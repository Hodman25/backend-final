const customerModel = require("../models/customerModel")
const bcrypt = require("bcryptjs")

const createCustomer = async (req, res) =>{
    const {name, phone,  email, password, address} = req.body

    const existEmail = await customerModel.findOne({email})

    if(existEmail){
        res.status(400).json({message: "this email is already exist"})
    }

    //hash password
    const hashPassword = await bcrypt.hash(password, 10)

    const newData = new customerModel({
        name, phone, email, address, password:hashPassword
    })

    await newData.save()

    res.send(newData)
}


//logIn
const customerLogIn = async (req, res) =>{
    try {

        const {email, password} = req.body

        //check email
        const checkEmail = await customerModel.findOne({email})

        if(!checkEmail){
          return  res.status(500).send({error: "invalid email"})

        }

        //password
        const checkPassword = await bcrypt.compare(password, checkEmail.password)

        if(!checkPassword){
         return   res.status(500).send({error: "invalid password"})
        }

        res.send({
            message: 'success login ',
            customer: {
                name: checkEmail.name,
                email: checkEmail.email,
                phone: checkEmail.phone,
                address: checkEmail.address,
            }
        })

        
    } 
    
    catch (error) {
        console.log(error)
        res.status(400) .json({error: "server error"})
    }
}

//read customer
const readCustomer = async (req, res) =>{
    const getData = await customerModel.find()
    if(getData){
        res.send(getData)
    }
}




module.exports = {createCustomer, customerLogIn, readCustomer}