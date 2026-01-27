const mongoose=require("mongoose")


const userSchema=new mongoose.Schema({
    username:String,
    gender:String,
    age:Number,
    email:String,
    password:String,
    education:String
})



const UserModel=mongoose.model("users",userSchema)

module.exports={UserModel}