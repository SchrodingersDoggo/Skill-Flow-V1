import jwt from "jsonwebtoken";

export const generateToken =  (res, user, message)=>{
    const token = jwt.sign({userId:user._id, role: user.role}, process.env.SECRET_KEY);
    console.log("turu")
    return res.status(200).cookie("token",token).json({success:true,message, user});
}