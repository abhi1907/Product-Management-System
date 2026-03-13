const Order = require('../models/order')

//Create order
exports.createOrder = async (req, res) => {
    try {

        const order = new Order(req.body)

        const savedOrder = await order.save()

        res.status(201).json({
            message: "Order created successfully",
            order: savedOrder
        })

    } catch (error) {

        res.status(500).json({ message: error.message })

    }
}
//Get all order

exports.getOrders = async (req, res) => {

  const page = parseInt(req.query.page) || 1
  const limit = parseInt(req.query.limit) || 5
  const skip = (page - 1) * limit

  try {

    const totalOrders = await Order.countDocuments()

    const orders = await Order.find()
      .skip(skip)
      .limit(limit)

    const totalPages = Math.ceil(totalOrders / limit)

    res.json({
      orders,
      totalPages
    })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }

}
//Get Order by ID

exports.getOrderById = async (req, res) => {
 try {

  const order = await Order.findById(req.params.id)

  if (!order) {
   return res.status(404).json({
    message: "Order not found"
   })
  }

  res.status(200).json(order)

 } catch (error) {

  res.status(500).json({ message: error.message })

 }
}           

//update Order
exports.updateOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        res.status(201).json(order)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

//Delete order

exports.deleteOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id)

        res.status(200).json({ message: "Order deleted successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

