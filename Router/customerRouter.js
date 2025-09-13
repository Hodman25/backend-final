const customerController = require("../controller/customerController")
const express = require("express")
const { verifyToken, isAdmin } = require("../middleware/Auth")

const rout = express()

rout.post("/create/customer", customerController.createCustomer)
rout.post("/create/login", customerController.customerLogIn)
rout.get("/read/customer", verifyToken, isAdmin, customerController.readCustomer)

module.exports = rout