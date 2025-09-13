const adminModel = require("../models/adminModel")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const createAdmin = async (req, res) =>{
    const {name,   email, password } = req.body

    const existEmail = await adminModel.findOne({email})

    if(existEmail){
        res.status(400).json({message: "this email is already exist"})
    }

    //hash password
    const hashPassword = await bcrypt.hash(password, 10)

    const newData = new adminModel({
        name,  email, password:hashPassword
    })

    await newData.save()

    res.send(newData)
}


//logIn
const adminLogIn = async (req, res) =>{
    try {

        const {email, password} = req.body

        //check email
        const checkEmail = await adminModel.findOne({email})

        if(!checkEmail){
          return  res.status(500).send({error: "invalid email"})

        }

        //password
        const checkPassword = await bcrypt.compare(password, checkEmail.password)

        if(!checkPassword){
         return   res.status(500).send({error: "invalid password"})
        }

        //token
        const token  = jwt.sign(
            {id: checkEmail._id, name: checkEmail.name, email: checkEmail.email, role: checkEmail.role },
            process.env.JWT_secret,
            {expiresIn: "1h"}
        )

        res.send({
            message: 'success login ',
            admin: {
                name: checkEmail.name,
                email: checkEmail.email,
                role: checkEmail.role
                
            },
            token
        })

        
    } 
    
    catch (error) {
        console.log(error)
        res.status(400) .json({error: "server error"})
    }
}

module.exports = {createAdmin, adminLogIn}