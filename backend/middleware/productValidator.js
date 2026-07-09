const { body, validationResult } = require("express-validator");

const validateProduct = [

    body("product_name")
        .trim()
        .notEmpty()
        .withMessage("Product name is required"),

    body("sku")
        .trim()
        .notEmpty()
        .withMessage("SKU is required"),

    body("quantity")
        .isInt({ min: 0 })
        .withMessage("Quantity must be 0 or greater"),

    body("minimum_stock")
        .isInt({ min: 0 })
        .withMessage("Minimum stock must be 0 or greater"),

    body("cost_price")
        .isFloat({ min: 0 })
        .withMessage("Cost price must be a positive number"),

    body("selling_price")
        .isFloat({ min: 0 })
        .withMessage("Selling price must be a positive number"),

    (req, res, next) => {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {

            return res.status(400).json({
                success: false,
                errors: errors.array()
            });

        }

        next();
    }

];

module.exports = validateProduct;