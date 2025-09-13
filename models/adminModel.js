const  mongoose = require("mongoose")

const adminSchema = mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    role: {type: String,
             enum: ["admin", "user"],
             default: "user"     },

}, {timestamps: true})

module.exports = mongoose.model("admins", adminSchema)