import mongoose, { Mongoose } from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required: true
    },
    description:{
        type:String,
        default:""
    },
    qualification:{
        type: String,
        default:""
    },
    EmploymentStatus:{
        type:String,
        enum:["Job Seeking","Placed"],
        default:"Job Seeking"
    },
    role:{
        type:String,
        enum:["recruiter","job seeker","admin"],
        default:"job seeker" 
    },
    verified:{
        type: Boolean,
        default:false
    },
    photoUrl:{
        type:String,
        default:""
    },
    // appliedtoJObs:{
    //     type:mongoose.Schema.Types.ObjectId,
    // }
},{timestamps:true});

export const User = mongoose.model("User", userSchema);