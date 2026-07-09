const Category = require("../models/Category");
const logger = require("../utils/logger");


// Create
exports.createCategory = async (req, res) => {

    try {

        const category = await Category.create(req.body);

        res.status(201).json({
            success: true,
            message: "Category created successfully",
            data: category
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
exports.getCategories = async (req, res) => {

    try {

        const categories = await Category.getAll();

        res.json({
            success: true,
            count: categories.length,
            data: categories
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

// Get By ID
exports.getCategory = async (req, res) => {

    try {

        const category = await Category.getById(req.params.id);

        if (!category) {

            return res.status(404).json({
                success: false,
                message: "Category not found"
            });

        }

        res.json({
            success: true,
            data: category
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Update
exports.updateCategory = async (req, res) => {

    try {

        const category = await Category.update(
            req.params.id,
            req.body
        );

        if (!category) {

            return res.status(404).json({
                success: false,
                message: "Category not found"
            });

        }

        res.json({
            success: true,
            message: "Category updated",
            data: category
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
exports.deleteCategory = async (req, res) => {

    try {

        const category = await Category.delete(req.params.id);

        if (!category) {

            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        res.json({
            success: true,
            message: "Category deleted"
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