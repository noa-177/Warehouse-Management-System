const express = require("express");

const router = express.Router();

const supplierController = require("../controllers/supplierController");

const auth = require("../middleware/auth");
const authorize = require("../middleware/authorize");

router.get("/", auth, supplierController.getSuppliers);

router.get("/:id", auth, supplierController.getSupplier);

router.post(
    "/",
    auth,
    authorize("admin", "manager"),
    supplierController.createSupplier
);

router.put(
    "/:id",
    auth,
    authorize("admin", "manager"),
    supplierController.updateSupplier
);

router.delete(
    "/:id",
    auth,
    authorize("admin"),
    supplierController.deleteSupplier
);

module.exports = router;