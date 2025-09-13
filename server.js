const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()
const produRouter = require("./Router/productRouter")
const customerRouter = require("./Router/customerRouter")
const orderRouter = require("./Router/orderRouter")
const adminRouter = require("./Router/adminRouter")

const app = express()
app.use(cors())

app.use(express.json())

const PORT = process.env.port || 7000

mongoose.connect(process.env.db_url).then(()=> console.log("connected to database"))

app.use(produRouter)
app.use(customerRouter)
app.use(orderRouter)
app.use(adminRouter)

app.use("/images", express.static("images"))

app.listen(PORT, ()=> console.log(`this server is running ${PORT}....`))

