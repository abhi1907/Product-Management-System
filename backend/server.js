require("dotenv").config()

const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")

const productRoutes = require("./routes/productRoutes")
const userRoutes = require("./routes/userRoutes")
const orderRoutes = require("./routes/orderRoutes")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err))

app.use("/api/products", productRoutes)
app.use("/api/users", userRoutes)
app.use("/api/orders", orderRoutes)

app.get("/", (req,res)=>{
 res.send("Server running")
})

app.listen(process.env.PORT, ()=>{
 console.log(`Server started on port ${process.env.PORT}`)
})