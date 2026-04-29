import { userModel } from "../models/userModel.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await userModel.findOne({ email })
        console.log("Yes got it:", user);
        if (!user) {
            return res.status(401).json({ errMsg: "Email does not exist" })
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) return res.status(401).json({ errMsg: "Invalid Password" })
        if (user.role !== 'admin') return res.status(403).json({ errMsg: "Access Denied" })

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET_KEY,
            { expiresIn: "1d" }
        )
        console.log("token created for admin:", token);
        return res.status(200).json({ message: "Login Success", admin: user, token })
    } catch (error) {
        return res.status(500).json({ errMsg: "Server error" })
    }
}
const deleteUserAdmin = async (req, res) => {
    try {
        const userId = req.params.id
        console.log(userId)
        await userModel.findByIdAndDelete(userId)
        res.status(200).json({message:"User Deleted Successfully"})
    } catch (error) {
        return res.status(500).json({ errMsg: "Server error" })
    }
}

export {
    adminLogin,
    deleteUserAdmin
}