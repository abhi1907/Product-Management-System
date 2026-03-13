const express = require("express")
const router = express.Router()
const orderController = require('../controllers/orderController')
const authMiddleware = require("../middleware/authMiddleware")

//Create order
router.post("/", authMiddleware, orderController.createOrder)
//Get all orders
router.get("/", authMiddleware, orderController.getOrder)
//Get order by Id
router.get("/:id", authMiddleware, orderController.getOrderById)
//update order
router.put("/:id", authMiddleware, orderController.updateOrder)
//Delete order
router.delete("/:id", authMiddleware, orderController.deleteOrder)

module.exports = router