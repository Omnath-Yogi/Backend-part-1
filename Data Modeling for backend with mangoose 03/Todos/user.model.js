import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
   
   
    
        //  username:String,
        //  email : String,
        //  isActive:Boolean mongoose supperpower define object for each 

        username:{
            type: String,
            required:true,
            unique:true,
            lowercase:true
        },
        email:{
            type : String,
            required : true,
            email:true,
            lowercase:true
        },
        password:{
            type:String,
            // required:[true,"password is required"] can accept string and pass custome messages
             required:true
        }

    },{timestamps:true}

)

export const User = mongoose.model("User",userSchema)