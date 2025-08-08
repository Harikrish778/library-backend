const users = require('../Models/userModel')
const jwt=require('jsonwebtoken')


exports.userreg = async (req, res) => {

    try {
        const { name, email, password,role,adress } = req.body
        if (!name || !email || !password || !adress) {
            return res.status(400).json("Please enter all fields")
        }
        const existing = await users.findOne({ email })
        if (existing) {
            return res.status(406).json("User already exists")
        }
        const newuser = new users({
            name,
            email,
            password,
            role,
            adress
        })
        await newuser.save()
        res.status(200).json(newuser)
    }

    catch (err) {
        console.log(err)
    }


}

exports.userlog = async (req, res) => {
    try {
        const {email, password, role } = req.body

        if (!email || !password) {
            return res.status(400).json("Please enter all fields!!")
        }

        const existing = await users.findOne({ email })
        if (existing) {
            const token=jwt.sign({userId:existing._id,role:existing.role},process.env.Key)
            return res.status(200).json({token})
        }
        else {
            return res.status(406).json("User doesnt exist please sign in")
        }
    }

    catch (err) {
        console.log(err)
    }
}

exports.getallUsers = async (req, res) => {
    try {
        const userlist = await users.find()
        res.status(200).json(userlist)
    }

    catch (err) {
        console.log(err)
    }
}