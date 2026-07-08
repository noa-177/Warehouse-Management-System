require("dotenv").config();

const app = require("./app");
const logger = require("./config/logger");
const pool = require("./config/db");

const PORT = process.env.PORT || 5000;

pool.connect()
    .then(() => {
        logger.info("Connected to PostgreSQL");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        logger.error(err);
        console.log(err);
    });

    