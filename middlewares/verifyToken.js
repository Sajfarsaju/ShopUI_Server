import jwt from 'jsonwebtoken'

export const verifyToken = (req,res,next)=>{
    console.log(req.headers);
    
    const authHeader = req.headers['authorization']
    // const authHeader = req.headers.authorization

    console.log("authentication header:", authHeader);
    
    if(!authHeader){
        return res.status(401).json({errMsg:"Unautherized user"})
    }
    console.log(authHeader.split(' '));
    
    const token = authHeader.split(' ')[1];

    console.log("Extracted token:", token);

    jwt.verify(token, process.env.JWT_SECRET_KEY, (err, user) =>{
        if(err){
            return res.status(403).json({errMsg:"Forbidden user"})
        }
        console.log("user from token:", user);
        req.user = user
        // req={
        //     body:{},
        //     params:"",
        //     user:{-id, role}
        // }

        
        next()
    })   
}