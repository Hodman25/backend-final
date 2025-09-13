const adminController = require("../controller/adminController")
const express = require("express")

const rout = express()

rout.post("/create/admin", adminController.createAdmin)
rout.post("/create/adminlogin", adminController.adminLogIn)

module.exports = rout