// const express = require("express");
// const EventEmitter = require("events")

import express from "express"
import EventEmitter from "events"
import userRouterHandler from "./routes/userRoute.js"
import productRouter from "./routes/productRoutes.js"
import notesRouter from "./routes/notesRouter.js"
import cors from 'cors'


// Built-in Modules
// 1. FS module
import fs from "fs"
// const fs = require("fs")

// 2. HTTP
import http from "http"
import adminRouter from "./routes/adminRouter.js"
import ConnectDB from "./config/dbConfig.js"
import { userModel } from "./models/userModel.js"
import { errHandling } from "./middlewares/errHandling.js"
import dotenv from 'dotenv'
// const http = require("http")
// 3. Path
// import path from "path"
// const path = require("path")
// const url = require("url")

// 4. OS
// const os = require("os")

dotenv.config()

const app = express();
const emitter = new EventEmitter()

app.use(cors({
    origin:"http://localhost:5173"
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))


// console.log(path.basename(__filename));
// console.log(path.basename(__dirname))
// console.log(path.dirname(__filename))

// console.log("Platform:", os.platform());
// console.log("CPU arc",os.arch());
// console.log("Total memory",os.totalmem());
// console.log("Free memory", os.freemem());


// fs.writeFile("sample.txt", "Hello, this message from Server side", (err) => {
//     if (err) {
//         console.log("Something went wrong");
//     }
//     // console.log("File created and content added successfully");
// })

// let user = {id:1 ,name: "john", age: "30", place: "Kerala" }

// let jsonData = JSON.stringify(user)



// Listening events
// emitter.on("Page visited", (url) => {
//     console.log("User visited the", url);
// })

// fs.readFile("data.json", (err, data)=>{
//     if(err) console.log("got err");

//     // console.log(JSON.parse(data));
// })

// app.get("/", (req, res) => {
//     // console.log("user requesting for:",req.originalUrl);
//     emitter.emit("Page visited", req.originalUrl)

//     fs.writeFile("data.json", jsonData, (err) => {
//         if (err) {
//             console.log("Something went wrong");
//         }
//         console.log("User data added into data.json file");
//     })

//     res.send("<h1>Welcome to Home page</h1>")
// })

// app.get("/", (req, res) => {
//     console.log("user requesting for:",req.originalUrl);
//     // emitter.emit("Page visited", req.originalUrl)
//     res.send("<h1>Welcome to Home page</h1>")
// })
// app.METHOD(PATH, HANDLER);
// Endpoint

// app.get("/about", (req, res) => {
//     console.log("user requesting for:",req.originalUrl);
//     // emitter.emit("Page visited", req.originalUrl)
//     res.send("<h1>Welcome to About page</h1>")
// })

// axios.post("/profile")
// axio.patch("/profile")
// axios.get("/profile")

// app.get("/profile", (req, res) => {
//     console.log("user requesting for:",req.originalUrl);
//     // Fetch profile data
//     // 
//     // emitter.emit("Page visited", req.originalUrl)
//     res.send("<h1>Welcome to Profile page</h1>")
// })

// app.post("/login", (req,res)=>{
//     console.log(req.body);


//     // checks userdata from DB
//     if(req.body.username){
//         console.log("Success");
//     } 
// })

// app.patch("/profile", (req, res)=>{
//     // Data update from the DB

//     let user = {
//         name:"John",
//         age:12
//     }

//     let updatdUser = {
//         name:"John",
//         age:15
//     }
//     res.send("Success")
// })

// app.put("/products", (req, res)=>{
//     let prod = {
//         title : "Watch"
//     }
// })

// function loginUser(req, res) {
//     // 
//     // 
//     res.send()
// }
// app.post("/login", loginUser)

// app.patch("/profile", (req, res) => {
//     console.log("user requesting for:",req.originalUrl);
//     // Updating the user

//     // 
//     // 
//     // emitter.emit("Page visited", req.originalUrl)
//     res.send("<h1>Welcome to About page</h1>")
// })

// const server = http.createServer((req,res)=>{
//     res.write("Hello")
//     res.end()

//     if(req.url === "/"){

//     }
//     if(req.url === "/about"){

//     }
// })

// server.listen(5000, () => console.log("Created.."))

// function loggerMiddleware(req, res , next){
//     console.log("Hey im a Application level middleware:", req.originalUrl);

//     next()
// }

// app.use(loggerMiddleware)

// app.use((req, res, next) => {
//   console.log("Application middleware");
//   next();
// });

// For parsing

app.use('/', userRouterHandler)
app.use('/notes', notesRouter)
app.use('/admin', adminRouter)

ConnectDB()

// userModel.create(
//     {
//         name: "John",
//         email:"John@gmail.com",
//         password: "123456",
//         isActive: true
//     }
// )

app.use(errHandling)

// const PORT = process.env.PORT || 6000
// console.log(PORT);

app.listen(4000, () => {
    console.log("Server running at localhost:6000");
})


// frontend = localhost:5173
// backend  = localhost:5000