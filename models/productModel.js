const mongoose = require("mongoose")
const AutoIncrement = require("mongoose-sequence")(mongoose);

const productSchema = mongoose.Schema({
    name: {type: String, required: true},
    price: {type: String, required: true},
    desc: {type: String, required: true},
    quantity: {type: Number, required: true},
    prImage: {type: String, required: true},
    category: {type: String, required: true},
    status: {type: String, enum: ["Available", "out of stock"], default: "Available"},
}, {timestamps: true})

productSchema.plugin(AutoIncrement, {inc_field: 'prId'});

productSchema.pre("save", function(next){// inta uusan save ta dhicin kahor ee shaqadan dhaceysa
    this.status = this.quantity > 0 ? "Available" : "out of stock"
    next()
})

//update
productSchema.pre("updateOne", function(next){
    const update = this.getUpdate()

    const quantity = update.$set?.quantity
    if(quantity !== undefined){
        update.$set.status = quantity > 0 ? "Available" : "out of stock"
    }
    next()
})


module.exports = mongoose.model("product", productSchema)