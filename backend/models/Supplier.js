const pool = require("../config/db");

class Supplier {

    // Create
    static async create(data) {

        const query = `
            INSERT INTO suppliers
            (
                company_name,
                contact_person,
                phone,
                email,
                address
            )
            VALUES($1,$2,$3,$4,$5)
            RETURNING *;
        `;

        const values = [
            data.company_name,
            data.contact_person,
            data.phone,
            data.email,
            data.address
        ];

        const result = await pool.query(query, values);

        return result.rows[0];
    }

    // Get All
    static async getAll() {

        const result = await pool.query(`
            SELECT *
            FROM suppliers
            ORDER BY id DESC
        `);

        return result.rows;
    }

    // Get By ID
    static async getById(id) {

        const result = await pool.query(
            "SELECT * FROM suppliers WHERE id=$1",
            [id]
        );

        return result.rows[0];
    }

    // Update
    static async update(id, data) {

        const query = `
            UPDATE suppliers
            SET
                company_name=$1,
                contact_person=$2,
                phone=$3,
                email=$4,
                address=$5
            WHERE id=$6
            RETURNING *;
        `;

        const values = [
            data.company_name,
            data.contact_person,
            data.phone,
            data.email,
            data.address,
            id
        ];

        const result = await pool.query(query, values);

        return result.rows[0];
    }

    // Delete
    static async delete(id) {

        const result = await pool.query(
            "DELETE FROM suppliers WHERE id=$1 RETURNING *",
            [id]
        );

        return result.rows[0];
    }

}

module.exports = Supplier;