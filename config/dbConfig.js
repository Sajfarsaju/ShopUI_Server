import mongoose from "mongoose";

const ConnectDB = async() => {
    try {
        await mongoose.connect(process.env.DATABASE_ATLAS_URL)
        console.log("DB Connected");
        
    } catch (error) {
        console.log(error);
        
    }
}

export default ConnectDB

// // async function name(params) {
    
// }