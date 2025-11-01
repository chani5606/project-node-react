const User = require("../models/User")
const bcyrpt = require("bcrypt")
const jwt = require("jsonwebtoken")

const login = async (req, res) => {
const {userName,password} = req.body
if(!userName || !password)
    return res.status(401).json({messege: "All the fileds are required"})
const foundUser = await User.findOne({userName:userName})
if(!foundUser)
    return res.status(401).json({messege: "Unathourized1"})
const manch = await bcyrpt.compare(password,foundUser.password)
if(!manch)
    return res.status(401).json({message: "Unathourized2"})
const userInfo ={
    _id: foundUser._id,
    firstName: foundUser.firstName,
    lastName:foundUser.lastName,
    email:foundUser.email,
    standing:foundUser.standing

}
const token = jwt.sign(userInfo,process.env.ACCESS_TOKEN_SECRET) 
res.json(token)


}
const register = async (req, res) => {
    const { firstName, lastName, phone, email, userName, password } = req.body

    if (!firstName || !lastName || !email || !userName || !password) {
        return res.status(404).json({ message: 'some of the fildes are required' })
    }
    const dabbelUser = await User.findOne({ userName: userName }).lean()
    if (dabbelUser)
        return res.status(409).json({message:"dabbel user"})
    const hashPassword = await bcyrpt.hash(password,10)

    const user = await User.create({ firstName, lastName, phone, email, userName, password:hashPassword })

    if (user) {
        return res.status(200).json({ message: 'the user created' })
    }
    else {
        return res.send("errr")
    }
}

module.exports = { login, register }
