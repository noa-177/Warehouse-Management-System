const pool = require("../config/db");

class Warehouse {

    // Create
    static async create(data) {

        const query = `
            INSERT INTO warehouses
            (
                warehouse_name,
                location,
                manager_name,
                capacity
            )
            VALUES($1,$2,$3,$4)
            RETURNING *;
        `;

        const values = [
            data.warehouse_name,
            data.location,
            data.manager_name,
            data.capacity
        ];

        const result = await pool.query(query, values);

        return result.rows[0];
    }

    // Get All
    static async getAll() {

        const result = await pool.query(`
            SELECT *
            FROM warehouses
            ORDER BY id DESC
        `);

        return result.rows;
    }

    // Get By ID
    static async getById(id) {

        const result = await pool.query(
            "SELECT * FROM warehouses WHERE id=$1",
            [id]
        );

        return result.rows[0];
    }

    // Update
    static async update(id, data) {

        const query = `
            UPDATE warehouses
            SET
                warehouse_name=$1,
                location=$2,
                manager_name=$3,
                capacity=$4
            WHERE id=$5
            RETURNING *;
        `;

        const values = [
            data.warehouse_name,
            data.location,
            data.manager_name,
            data.capacity,
            id
        ];

        const result = await pool.query(query, values);

        return result.rows[0];
    }

    // Delete
    static async delete(id) {

        const result = await pool.query(
            "DELETE FROM warehouses WHERE id=$1 RETURNING *",
            [id]
        );

        return result.rows[0];
    }

}

module.exports = Warehouse;