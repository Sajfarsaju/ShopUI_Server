import { userModel } from "../models/userModel.js";
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'

const tasks = []

const addTask = (req, res) => {
    console.log("Ok request reached");

    console.log(req.body);

    tasks.push(req.body)
    console.log(tasks);


    res.json({ Alltasks: tasks })
}


const handleHome = (req, res) => {
    console.log("From userController.js file:");

    console.log("user requesting for:", req.originalUrl);


    // accessing data from DB



    // emitter.emit("Page visited", req.originalUrl)
    res.send("<h1>Welcome to Home page</h1>")
}


const loadAboutPage = (req, res) => {
    console.log("From userController.js file:");
    console.log("user requesting for:", req.originalUrl);
    // emitter.emit("Page visited", req.originalUrl)
    res.send("<h1>Welcome to About page</h1>")
}

const viewProducts = (req, res) => {
    console.log("From userRoute.js file:");

    console.log("user requesting for:", req.originalUrl);
    // emitter.emit("Page visited", req.originalUrl)
    res.send("<h1>Welcome to Products Page</h1>")
}

const singleViewProduct = (req, res) => {
    console.log("From userRoute.js file:");

    console.log("user requesting for:", req.originalUrl);
    // emitter.emit("Page visited", req.originalUrl)
    res.send("<h1>Welcome to Products Page</h1>")
}

const createUser = async (req, res) => {
    try {
        console.log("Going to create");

        // const {name, email, status} = req.body

        console.log(req.body);

        // const users = await userModel.create(req.body)

        const users = await userModel.insertMany(req.body)

        return res.status(201).json({ users: users, success: true })

    } catch (error) {
        console.log(error);
    }
}

const getAllUser = async (req, res) => {
    try {
        const users = await userModel.find()
        return res.status(200).json({ users: users })
    } catch (error) {
        console.log(error);
    }
}

const getSingleUser = async (req, res, next) => {
    try {
        console.log("user id:", req.params.userId);
        const user = await userModel.findById(req.params.userId)

        if (user) {
            return res.status(200).json({ user: user })
        } else {
            return res.status(404).json({ message: "User Not Found..." })
        }
    } catch (error) {
        // console.log(error);
        // res.status(500).json({message:"Server Error"})

        next(error)
    }
}

const updateUser = async (req, res, next) => {
    try {
        console.log("ID to update:", req.params.userId);

        const updated = await userModel.findByIdAndUpdate(
            req.params.userId,
            { $set: req.body },
            { new: true }
        )
        console.log(updated);

        return res.status(200).json({ updatedUser: updated })
    } catch (err) {
        // console.log(err)
        next(err)
    }
}
const deleteUser = async (req, res) => {
    try {
        await userModel.findByIdAndDelete(req.params.userId)
        return res.status(200).json({ message: "User Deleted" })
    } catch (error) {
        console.log(error);
    }
}

const filterUser = async (req, res) => {
    try {
        const { age, name } = req.query

        let filterQuery = {}
        if (age) {
            filterQuery.age = { $gte: Number(age) }
        }
        if (name) {
            filterQuery.name = name
        }
        console.log(filterQuery);

        const users = await userModel.find(filterQuery)

        // const users = await userModel.find({ age: { $gte: age }, name: name })
        console.log(users);
        return res.status(200).json({ data: users })
    } catch (error) {
        console.log(error);
    }
}
const handleSignup = async (req, res) => {
    try {
        const { username, email, password } = req.body
        console.log(req.body);

        if (username.trim().length === 0 || email.trim().length === 0 || password.trim().length === 0) {
            return res.status(404).json({ errMsg: "User name is required" })
        }
        // Check the user exist or not
        const existingUser = await userModel.findOne({ email })
        console.log("Existing:", existingUser);

        if (existingUser) {
            return res.status(400).json({ errMsg: "Email already exist, try other one" })
        }

        console.log("Before hashing:", password);
        // Hashing password using bcrypt
        const hashedPasswrd = await bcrypt.hash(password, 10)
        console.log("after hashing pass:", hashedPasswrd);

        await userModel.create({
            name: username,
            email,
            password: hashedPasswrd
        })

        return res.status(201).json({ message: "User Created" })

    } catch (err) {
        return res.status(500).json({ errMsg: "Server error" })
    }
}

const handleLogin = async (req, res) => {
    try {
        console.log("API reached");
        
        const { email, password } = req.body

        const user = await userModel.findOne({ email: email })
        console.log("Got user:", user);
        if (!user) {
            return res.status(404).json({ errMsg: "User not found" })
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(401).json({errMsg:"Invalid password, try again.."})
        }

        const token = jwt.sign(
            {
                id: user._id,
                name: user.name,
                role: user.role
            },//payload
            process.env.JWT_SECRET_KEY,
            { expiresIn: "1h" }
        )
        console.log("token created:", token);

        return res.status(200).json({ user: user, token: token, message: "Login Success" })

    } catch (error) {
        return res.status(500).json({ errMsg: "Server error" })
    }
}

const getProfile = async (req, res) => {
    try {
        const user = await userModel.findOne({ email: "aliya@gmail.com" })
        console.log("Got user:", user);

        return res.status(200).json({ user: user, message: "Profile page successfully loaded" })
    } catch (error) {
        return res.status(500).json({ errMsg: "Server error" })
    }
}

// Named export
export {
    handleHome,
    loadAboutPage,
    viewProducts,
    singleViewProduct,
    addTask,
    createUser,
    getAllUser,
    getSingleUser,
    updateUser,
    deleteUser,
    filterUser,
    handleSignup,
    handleLogin,
    getProfile
}





