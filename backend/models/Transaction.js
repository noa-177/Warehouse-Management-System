const pool = require("../config/db");

class Transaction {

    static async create(data, userId) {

        const client = await pool.connect();

        try {

            await client.query("BEGIN");

            const productResult = await client.query(
                "SELECT quantity FROM products WHERE id = $1",
                [data.product_id]
            );

            if (productResult.rows.length === 0) {
                throw new Error("Product not found");
            }

            let currentQty = productResult.rows[0].quantity;
            let newQty = currentQty;

            switch (data.transaction_type) {

                case "IN":
                    newQty += Number(data.quantity);
                    break;

                case "OUT":

                    if (currentQty < data.quantity) {
                        throw new Error("Insufficient stock");
                    }

                    newQty -= Number(data.quantity);
                    break;

                case "ADJUSTMENT":
                    newQty = Number(data.quantity);
                    break;

                case "TRANSFER":
                    if (currentQty < data.quantity) {
                        throw new Error("Insufficient stock");
                    }
                    newQty -= Number(data.quantity);
                    break;

                default:
                    throw new Error("Invalid transaction type");
            }

            await client.query(
                "UPDATE products SET quantity=$1 WHERE id=$2",
                [newQty, data.product_id]
            );

            const result = await client.query(
                `
                INSERT INTO inventory_transactions
                (
                    product_id,
                    user_id,
                    warehouse_id,
                    transaction_type,
                    quantity,
                    remarks
                )
                VALUES($1,$2,$3,$4,$5,$6)
                RETURNING *;
                `,
                [
                    data.product_id,
                    userId,
                    data.warehouse_id,
                    data.transaction_type,
                    data.quantity,
                    data.remarks
                ]
            );

            await client.query("COMMIT");

            return result.rows[0];

        } catch (error) {

            await client.query("ROLLBACK");
            throw error;

        } finally {

            client.release();

        }

    }

    static async getAll() {

        const result = await pool.query(`
            SELECT
                t.*,
                p.product_name,
                u.full_name,
                w.warehouse_name

            FROM inventory_transactions t

            LEFT JOIN products p
                ON t.product_id = p.id

            LEFT JOIN users u
                ON t.user_id = u.id

            LEFT JOIN warehouses w
                ON t.warehouse_id = w.id

            ORDER BY t.created_at DESC
        `);

        return result.rows;
    }

}

module.exports = Transaction;