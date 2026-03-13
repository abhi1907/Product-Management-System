const Product = require("../models/product")
const axios = require("axios")

// CREATE PRODUCT
exports.createProduct = async (req,res)=>{

  try{

    const product = new Product({
      name:req.body.name,
      price:req.body.price,
      description:req.body.description,
      userId:req.user.id
    })

    await product.save()

    res.json(product)

  }catch(error){
    res.status(500).json({message:error.message})
  }

}
exports.getProducts = async (req, res) => {

  const page = parseInt(req.query.page) || 1
  const limit = parseInt(req.query.limit) || 5
  const skip = (page - 1) * limit

  try {

    const totalProducts = await Product.countDocuments({
      userId: req.user.id
    })

    const products = await Product.find({
      userId: req.user.id
    })
    .skip(skip)
    .limit(limit)

    const totalPages = Math.ceil(totalProducts / limit)

    res.json({
      products,
      totalPages
    })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }

}
// UPDATE PRODUCT (only if product belongs to user)
exports.updateProduct = async (req, res) => {

  try {

    const product = await Product.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id
      },
      {
        name: req.body.name,
        price: req.body.price,
        description: req.body.description
      },
      { new: true }
    )

    if (!product) {
      return res.status(404).json({
        message: "Product not found or unauthorized"
      })
    }

    res.json(product)

  } catch (error) {

    res.status(500).json({
      message: error.message
    })

  }

}


// DELETE PRODUCT (only if product belongs to user)
exports.deleteProduct = async (req, res) => {

  try {

    const product = await Product.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    })

    if (!product) {
      return res.status(404).json({
        message: "Product not found or unauthorized"
      })
    }

    res.json({
      message: "Product deleted successfully"
    })

  } catch (error) {

    res.status(500).json({
      message: error.message
    })

  }

}


// WEATHER API
exports.getWeather = async (req, res) => {

    try {

        const response = await axios.get(
            "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current_weather=true"
        )

        res.json(response.data)

    } catch (error) {

        res.status(500).json({ message: "Weather API error" })

    }

}