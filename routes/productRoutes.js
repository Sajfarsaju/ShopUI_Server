import express from 'express'

const productRouter = express.Router()


productRouter.get('/viewproducts', (req, res) => {
    console.log("From userRoute.js file:");

    console.log("user requesting for:", req.originalUrl);
    // emitter.emit("Page visited", req.originalUrl)
    res.send("<h1>Welcome to Products Page</h1>")
})

productRouter.get('/singleproduct', (req, res) => {
    console.log("From userRoute.js file:");

    console.log("user requesting for:", req.originalUrl);
    // emitter.emit("Page visited", req.originalUrl)
    res.send("<h1>Welcome to Products Page</h1>")
})

export default productRouter