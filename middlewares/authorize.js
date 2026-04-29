
function authorize(role) {
    return function(req,res,next){
        // if(!req.user){

        // }
        console.log("role",role);

        // console.log(req.body);
        
        
        console.log("req user:", req.user);
        
        if(role !== req.user.role){
            return res.status(403).json({errMsg:"No permission"})
        }
        next()
    }
}
export {authorize}