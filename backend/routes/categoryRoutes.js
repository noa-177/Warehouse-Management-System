const express = require("express");

const router = express.Router();

const categoryController = require("../controllers/categoryController");

const auth = require("../middleware/auth");

const authorize = require("../middleware/authorize");

// Read
router.get("/", auth, categoryController.getCategories);

router.get("/:id", auth, categoryController.getCategory);

// Create
router.post(
    "/",
    auth,
    authorize("admin", "manager"),
    categoryController.createCategory
);

// Update
router.put(
    "/:id",
    auth,
    authorize("admin", "manager"),
    categoryController.updateCategory
);

// Delete
router.delete(
    "/:id",
    auth,
    authorize("admin"),
    categoryController.deleteCategory
);

module.exports = router;