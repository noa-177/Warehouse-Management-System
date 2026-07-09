const Warehouse = require("../models/Warehouse");
const logger = require("../utils/logger");


// Create
exports.createWarehouse = async (req, res) => {

    try {

        const warehouse = await Warehouse.create(req.body);

        res.status(201).json({
            success: true,
            message: "Warehouse created successfully",
            data: warehouse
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
exports.getWarehouses = async (req, res) => {

    try {

        const warehouses = await Warehouse.getAll();

        res.json({
            success: true,
            count: warehouses.length,
            data: warehouses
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
exports.getWarehouse = async (req, res) => {

    try {

        const warehouse = await Warehouse.getById(req.params.id);

        if (!warehouse) {

            return res.status(404).json({
                success: false,
                message: "Warehouse not found"
            });

        }

        res.json({
            success: true,
            data: warehouse
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Update
exports.updateWarehouse = async (req, res) => {

    try {

        const warehouse = await Warehouse.update(req.params.id, req.body);

        if (!warehouse) {

            return res.status(404).json({
                success: false,
                message: "Warehouse not found"
            });

        }

        res.json({
            success: true,
            message: "Warehouse updated successfully",
            data: warehouse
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
exports.deleteWarehouse = async (req, res) => {

    try {

        const warehouse = await Warehouse.delete(req.params.id);

        if (!warehouse) {

            return res.status(404).json({
                success: false,
                message: "Warehouse not found"
            });

        }

        res.json({
            success: true,
            message: "Warehouse deleted successfully"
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