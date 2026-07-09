const express = require("express");

const router = express.Router();

const transactionController = require("../controllers/transactionController");

const auth = require("../middleware/auth");
const authorize = require("../middleware/authorize");

router.get(
    "/",
    auth,
    transactionController.getTransactions
);

router.post(
    "/",
    auth,
    authorize("admin", "manager"),
    transactionController.createTransaction
);

module.exports = router;