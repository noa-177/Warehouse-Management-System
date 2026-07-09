const express = require("express");

const router = express.Router();

const warehouseController = require("../controllers/warehouseController");

const auth = require("../middleware/auth");
const authorize = require("../middleware/authorize");

router.get("/", auth, warehouseController.getWarehouses);

router.get("/:id", auth, warehouseController.getWarehouse);

router.post(
    "/",
    auth,
    authorize("admin", "manager"),
    warehouseController.createWarehouse
);

router.put(
    "/:id",
    auth,
    authorize("admin", "manager"),
    warehouseController.updateWarehouse
);

router.delete(
    "/:id",
    auth,
    authorize("admin"),
    warehouseController.deleteWarehouse
);

module.exports = router;