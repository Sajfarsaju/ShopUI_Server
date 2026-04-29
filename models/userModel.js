import mongoose from "mongoose";


// {
//   name
//   email,
//   password,
//   isActive
// }
const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    password:{
      type:String,
      required:true
    },
    age:{
      type:Number,
      default:18
    },
    role:{
      type: String,
      enum:["user","admin"],
      default:"user",
    }
    // age:{
    //   type:Number,
    //   required:true
    // },
    // status: {
    //   type: String,
    //   required: true
    // }
  }
)

export const userModel = mongoose.model("Users", userSchema)
