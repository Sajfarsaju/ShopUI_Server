import express from 'express'

const userRouter = express.Router()

import { handleHome, loadAboutPage, viewProducts, singleViewProduct, addTask, createUser, getAllUser, getSingleUser, updateUser, deleteUser, filterUser, handleSignup,handleLogin, getProfile } from '../controller/userController.js';
import { verifyToken } from '../middlewares/verifyToken.js';


export const checkUrl = (req,res, next) => {
    console.log("Helo Im a Route level middleware for:", req.originalUrl);
    
    next()
}

// userRouter.get('/', handleHome)
// userRouter.get("/about", loadAboutPage)
// userRouter.get('/products', checkUrl ,viewProducts)
// userRouter.get('/viewProduct', singleViewProduct)
// userRouter.post("/addtask", addTask)

userRouter.post('/signup', handleSignup)
userRouter.post('/login', handleLogin)

userRouter.get('/profile', verifyToken , getProfile)
// userRouter.get('/profile', verifyToken , getProfile)

userRouter.post("/create", createUser)
userRouter.get("/users", getAllUser)
userRouter.get("/users/:userId", getSingleUser)
userRouter.put("/users/:userId", updateUser)
userRouter.delete("/users/:userId", deleteUser)
userRouter.get('/filterUsers', filterUser)

// Default
export default userRouter