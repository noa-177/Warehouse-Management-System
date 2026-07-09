const Product = require("../models/Product");
const logger = require("../utils/logger");

// Create Product
exports.createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);

logger.info(
    `Product ${product.product_name} created by user ${req.user.id}`
);

res.status(201).json({
    success:true,
    data:product
});

    } catch (error) {
        logger.error({
    message: error.message,
    stack: error.stack
});


        res.status(500).json({
            success: false,
            message: "Failed to create product"
        });
    }
};

// Get All Products
exports.getProducts = async (req, res) => {

    try {

        const search = req.query.search || "";

        const page = parseInt(req.query.page) || 1;

        const limit = parseInt(req.query.limit) || 10;

        const products = await Product.getAll(
            search,
            page,
            limit
        );

        res.json({
            success: true,
            page,
            limit,
            count: products.length,
            data: products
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

// Get Product by ID
exports.getProductById = async (req, res) => {

    try {

        const product = await Product.getById(req.params.id);

        if (!product) {

            return res.status(404).json({
                success: false,
                message: "Product not found"
            });

        }

        res.json({
            success: true,
            data: product
        });

    } catch (error) {

        logger.error({
    message: error.message,
    stack: error.stack
});


        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

// Update Product
exports.updateProduct = async (req, res) => {

    try {

        const product = await Product.update(
            req.params.id,
            req.body
        );
        logger.info(
    `Product ${product.id} updated by user ${req.user.id}`
);

        if (!product) {

            return res.status(404).json({
                success: false,
                message: "Product not found"
            });

        }

        res.json({
            success: true,
            message: "Product updated successfully",
            data: product
        });

    } catch (error) {

        logger.error({
    message: error.message,
    stack: error.stack
});


        res.status(500).json({
            success: false,
            message: "Failed to update product"
        });

    }

};

// Delete Product
exports.deleteProduct = async (req, res) => {

    try {

        await Product.delete(req.params.id);

        res.json({
            success: true,
            message: "Product deleted successfully"
        });

    } catch (error) {
        logger.info(
    `Product ${req.params.id} deleted by user ${req.user.id}`
);

        logger.error({
    message: error.message,
    stack: error.stack
});


        res.status(500).json({
            success: false,
            message: "Failed to delete product"
        });

    }

};