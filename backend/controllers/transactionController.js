const Transaction = require("../models/Transaction");
const logger = require("../utils/logger");


exports.createTransaction = async (req, res) => {

    try {

        const transaction = await Transaction.create(
            req.body,
            req.user.id
        );

        res.status(201).json({
            success: true,
            message: "Transaction completed successfully",
            data: transaction
        });

    } catch (error) {

        logger.error({
    message: error.message,
    stack: error.stack
});


        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};

exports.getTransactions = async (req, res) => {

    try {

        const transactions = await Transaction.getAll();

        res.json({
            success: true,
            count: transactions.length,
            data: transactions
        });

    } catch (error) {

        logger.error({
    message: error.message,
    stack: error.stack
});


        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};