const express = require("express");

const ClientController = require("../Controllers/ClientController")
const VehicleController = require("../Controllers/VehicleController")
const OrderController = require("../Controllers/OrderController")

const router = express.Router()

router.get("/clients", ClientController.list)
router.post("/clients", ClientController.create)

router.get("/vehicles", VehicleController.list)
router.post("/vehicles", VehicleController.create)
router.post("/vehicles/delete/:id", VehicleController.delete)
router.post("/vehicles/update/:id", VehicleController.update)

router.get("/orders", OrderController.list)
router.post("/orders", OrderController.create)

router.get("/", (req, res) => {
    res.render("home");
})

module.exports = router;