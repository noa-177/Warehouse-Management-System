const pool = require("../config/db");

class Category {

    // Create Category
    static async create(data) {

        const query = `
            INSERT INTO categories(name, description)
            VALUES($1,$2)
            RETURNING *;
        `;

        const values = [
            data.name,
            data.description
        ];

        const result = await pool.query(query, values);

        return result.rows[0];
    }

    // Get All Categories
    static async getAll() {

        const result = await pool.query(`
            SELECT *
            FROM categories
            ORDER BY id DESC
        `);

        return result.rows;
    }

    // Get Category By ID
    static async getById(id) {

        const result = await pool.query(
            "SELECT * FROM categories WHERE id=$1",
            [id]
        );

        return result.rows[0];
    }

    // Update Category
    static async update(id, data) {

        const query = `
            UPDATE categories

            SET
                name=$1,
                description=$2

            WHERE id=$3

            RETURNING *;
        `;

        const values = [
            data.name,
            data.description,
            id
        ];

        const result = await pool.query(query, values);

        return result.rows[0];
    }

    // Delete Category
    static async delete(id) {

        const result = await pool.query(
            "DELETE FROM categories WHERE id=$1 RETURNING *",
            [id]
        );

        return result.rows[0];
    }

}

module.exports = Category;