const express = require("express")
const router = express.Router()

const productController = require("../controllers/productController")
const authMiddleware = require("../middleware/authMiddleware")

// Create product
router.post("/", authMiddleware, productController.createProduct)

// Get all products
router.get("/", authMiddleware, productController.getProducts)

//Weather forecast
router.get("/weather", authMiddleware, productController.getWeather)

// Update product
router.put("/:id", authMiddleware, productController.updateProduct)

// Delete product
router.delete("/:id", authMiddleware, productController.deleteProduct)

module.exports = router