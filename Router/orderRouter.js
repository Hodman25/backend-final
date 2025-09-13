const express = require("express")
const orderController = require("../controller/orderController")


const rout = express()
rout.post("/create/order", orderController.createOrder)
rout.get("/read/order", orderController.readOrder)
rout.get("/getTotalIncome/order", orderController.getTotalIncome)
rout.get("/getTopcustomer/order", orderController.getTopCustomer)

module.exports = rout