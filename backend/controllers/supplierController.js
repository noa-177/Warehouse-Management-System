const Supplier = require("../models/Supplier");
const logger = require("../utils/logger");


// Create
exports.createSupplier = async (req, res) => {

    try {

        const supplier = await Supplier.create(req.body);

        res.status(201).json({
            success: true,
            message: "Supplier created successfully",
            data: supplier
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

// Get All
exports.getSuppliers = async (req, res) => {

    try {

        const suppliers = await Supplier.getAll();

        res.json({
            success: true,
            count: suppliers.length,
            data: suppliers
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

// Get One
exports.getSupplier = async (req, res) => {

    try {

        const supplier = await Supplier.getById(req.params.id);

        if (!supplier) {

            return res.status(404).json({
                success: false,
                message: "Supplier not found"
            });

        }

        res.json({
            success: true,
            data: supplier
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Update
exports.updateSupplier = async (req, res) => {

    try {

        const supplier = await Supplier.update(req.params.id, req.body);

        if (!supplier) {

            return res.status(404).json({
                success: false,
                message: "Supplier not found"
            });

        }

        res.json({
            success: true,
            message: "Supplier updated successfully",
            data: supplier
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

// Delete
exports.deleteSupplier = async (req, res) => {

    try {

        const supplier = await Supplier.delete(req.params.id);

        if (!supplier) {

            return res.status(404).json({
                success: false,
                message: "Supplier not found"
            });

        }

        res.json({
            success: true,
            message: "Supplier deleted successfully"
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