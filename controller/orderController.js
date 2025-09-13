const orderModel = require("../models/orderModel")
const productModel = require("../models/productModel")

const createOrder = async (req, res)=>{
    const {customer, products} = req.body


    if(!products || products.length === 0 ){
        return res.status(400).json({message: "product is required"})

    }

    let TotalAmount = 0 
    let orders = []

    for(let items of products) {
        const productData = await productModel.findById(items.productId)


        if(!productData){
            return res.status(400).json({error: "this product not found"})
        }

        //total amount
        let price = productData.price
        let total = price * items.quantity
        TotalAmount += total

        // quantity
        if(items.quantity > productData.quantity){
            return res.status(400).json({message: "this product out of stock "})
        }

        productData.quantity -= items.quantity
        await productData.save()


        orders.push({
            productId: productData._id,
            quantity: items.quantity,
            price,
            total
        })
    }

    //si uusan serverka u crash garobin wye
    if(!customer){
        return res.status(400).json({message: "customer required"})
    }



    //save order
    const newData = new orderModel({
        customer,
        products: orders,
        TotalAmount
    })
    await newData.save()

    res.send(newData)
}

//read
const readOrder = async (req, res) =>{
    const getData = await orderModel.find()
    if(getData){
        res.send(getData)
    }
}

//total income
const getTotalIncome = async (req, res) =>{
    const totalAmount = await orderModel.aggregate([
        {
            $group: {_id: null, totalIncome: {$sum: "$TotalAmount"}}
        }
    ])
    if(totalAmount){
        res.send(totalAmount)
    }
}

//top customer
const getTopCustomer = async (req, res) =>{
    const topCustomer = await orderModel.aggregate([
        {
            $group: {
                _id: "$customer",
                totalSpent: {$sum: "$TotalAmount"},
                orderCount: {$sum: 1}
            }
        },
        {$sort: {totalSpent: -1}},
        {$limit: 5}
    ])

    if(topCustomer.length === 0 ){
        return res.status(400).json({message: "none customer founded"})
    }

    res.json(
      topCustomer.map(item => ({
            customer: item._id,
            totalSpent: item.totalSpent,
            orderCount: item.orderCount
        }))
    )
}

module.exports = {createOrder, readOrder, getTotalIncome, getTopCustomer}