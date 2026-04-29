import express from 'express'
import { adminLogin, deleteUserAdmin } from '../controller/adminController.js';
// import { deleteUser } from '../controller/userController.js';
import { verifyToken } from '../middlewares/verifyToken.js';
import {authorize} from '../middlewares/authorize.js'

const adminRouter = express.Router()


adminRouter.get('/dashboard', (req, res) => {
    console.log("From adminRoute.js file:");

    console.log("user requesting for:", req.originalUrl);
    // emitter.emit("Page visited", req.originalUrl)
    res.send("<h1>Welcome to Admin Dashboard Page</h1>")
})

adminRouter.post('/login', adminLogin)
adminRouter.delete("/users/:id",verifyToken, authorize("admin") , deleteUserAdmin)

export default adminRouter