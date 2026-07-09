const pool = require("../config/db");

class Product {

    static async create(data) {

        const query = `
        INSERT INTO products
        (
            product_name,
            sku,
            barcode,
            category_id,
            supplier_id,
            warehouse_id,
            quantity,
            minimum_stock,
            cost_price,
            selling_price,
            description
        )

        VALUES
        (
            $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11
        )

        RETURNING *;
        `;

        const values = [

            data.product_name,

            data.sku,

            data.barcode,

            data.category_id,

            data.supplier_id,

            data.warehouse_id,

            data.quantity,

            data.minimum_stock,

            data.cost_price,

            data.selling_price,

            data.description

        ];

        const result = await pool.query(query, values);

        return result.rows[0];

    }

static async getAll(search = "", page = 1, limit = 10, lowStock = false) {

    const offset = (page - 1) * limit;

    let query = `
        SELECT
            p.*,
            c.name AS category,
            s.company_name,
            w.warehouse_name
        FROM products p

        LEFT JOIN categories c
            ON p.category_id = c.id

        LEFT JOIN suppliers s
            ON p.supplier_id = s.id

        LEFT JOIN warehouses w
            ON p.warehouse_id = w.id

        WHERE (
            LOWER(p.product_name) LIKE LOWER($1)
            OR LOWER(p.sku) LIKE LOWER($1)
        )
    `;

    const values = [`%${search}%`];

    if (lowStock) {
        query += `
            AND p.quantity <= p.minimum_stock
        `;
    }

    query += `
        ORDER BY p.id DESC
        LIMIT $2 OFFSET $3
    `;

    values.push(limit);
    values.push(offset);

    const result = await pool.query(query, values);

    return result.rows;
}

    static async getById(id) {

        const result = await pool.query(

            "SELECT * FROM products WHERE id=$1",

            [id]

        );

        return result.rows[0];

    }

    static async update(id,data){

        const query=`

        UPDATE products

        SET

        product_name=$1,

        sku=$2,

        barcode=$3,

        category_id=$4,

        supplier_id=$5,

        warehouse_id=$6,

        quantity=$7,

        minimum_stock=$8,

        cost_price=$9,

        selling_price=$10,

        description=$11

        WHERE id=$12

        RETURNING *;

        `;

        const values=[

            data.product_name,

            data.sku,

            data.barcode,

            data.category_id,

            data.supplier_id,

            data.warehouse_id,

            data.quantity,

            data.minimum_stock,

            data.cost_price,

            data.selling_price,

            data.description,

            id

        ];

        const result=await pool.query(query,values);

        return result.rows[0];

    }

    static async delete(id){

        await pool.query(

            "DELETE FROM products WHERE id=$1",

            [id]

        );

    }

}

module.exports=Product;