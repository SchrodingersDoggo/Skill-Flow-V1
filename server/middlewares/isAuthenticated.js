import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

const isAuthenticated = async (req, res, next)=>{
    try{
        const token = req.cookies.token;
        if(!token){
            return res.status(401).json({
                message:"User not authenticated",
                success:false,
            });
        }
        const decode = await jwt.verify(token, process.env.SECRET_KEY);
        
        if(!decode){
            return res.status(401).json({
                message:"Invalid token",
                success:false
            })
        }
        const user = await User.findById(decode.userId).select("-password");
        req.id= decode.userId;
        // req.user={
        //     _id: decode.userId,
        //     role: decode.role
        // };
        req.user=user;
        next();
    }catch(err){
        console.log(err);
        return res.status(500).json({
            success:false,
            message:"user not authenticated"
        })
    }
}

export default isAuthenticated;