const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const auth = require("../middleware/auth");
const authorize = require("../middleware/authorize");
const validateProduct = require("../middleware/productValidator");

// Get all products
router.get(
    "/",
    auth,
    productController.getProducts
);

// Get one product
router.get(
    "/:id",
    auth,
    productController.getProductById
);

// Create product
router.post(
    "/",
    auth,
    authorize("admin", "manager"),
    validateProduct,
    productController.createProduct
);

// Update product
router.put(
    "/:id",
    auth,
    authorize("admin", "manager"),
    validateProduct,
    productController.updateProduct
);

// Delete product
router.delete(
    "/:id",
    auth,
    authorize("admin"),
    productController.deleteProduct
);

module.exports = router;