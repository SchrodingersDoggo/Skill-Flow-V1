import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/generateToken.js";


export const regitser = async (req, res)=>{
    try{
        const {name, email, password, role}= req.body;
        if(!name||!email||!password){
            return res.status(400).json({
                success:false,
                message:"All fields are required."
            })
        }
        const user = await User.findOne({email});
        if(user){
            return res.status(400).json({
                success:false,
                message:"User already exist with this email."
            })
        }
       
        const hashedPassword = await bcrypt.hash(password,10);
        const savedUser = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        });
        // console.log("turu")
        generateToken(res, savedUser, `Account created successfully`);
    }catch(err){
        return res.status(500).json({
            success:false,
            message:"Failed to register",
            err
        })
    }
}

export const login = async (req, res) =>{
    try{
        const {email, password}=req.body;
        if(!email||!password){
            return res.status(400).json({
                success:false,
                message:"All fields are required."
            })
        }
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({
                success:false,
                message:"Incorrect email or password"
            })
        }
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if(!isPasswordMatch){
            return res.status(400).json({
                success:false,
                message:"Incorrect email or password"
            });
        }
        generateToken(res, user, `Welcome back ${user.name}`);
    }catch(err){
        return res.status(500).json({
            success:false,
            message:"Failed to login"
        })
    }
}

export const logout= async (req, res)=>{
    try{
        return res.status(200).cookie("token","").json({message:"Logged out successfully.",success:true});
    }catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Failed to logout"
        }) 
    }
}

export const verify= async(req, res, userId)=>{
    try{
        const {userId}=req.params;

        const user = await User.findByIdAndUpdate(
            userId, 
            {verified:true},
            {new:true}
        )
        if(!user) return res.status(404).json({message:"User not found"});
        return res.status(200).json({success:true,message:"Verified!"});
    }catch(err){
        console.log(err)
        return res.status(500).json({
            success:false,
            message:"Failed to verify"
        })
    }
}

export const getProfile = async (req, res)=>{
    try{
        const userId=req.id;
        const user= await User.findById(userId).select("-password");
        if(!user){
            return res.status(404).json({
                message:"user not found",
                success:false
            })
        }
        return res.status(200).json({
            success:true,
            user
        })
    }catch(err){
        return res.status(500).json({
            success:false,
            message:"failed to load user"
        })
    }
}

export const editProfile = async (req, res)=>{
    try{
        const userId = req.id;
        if(!userId){
            return res.status(401).json({success:false, message:"Unauthorized"});
        }

        const Allowed_field=["name","description","qualification","EmploymentStatus"];
        const Blocked_field=["role","verified","email","password","_id","__v"];
        
        for(const field of Blocked_field){
            if(req.body[field]!==undefined){
                return res.status(403).json({
                    success:false,
                    message:`Field "${field}" cannot be modified`,
                })
            }
        }

        const updates={};
        for(const field of Allowed_field){
            if(req.body[field]!==undefined){
                updates[field] = typeof req.body[field]==="string"? req.body[field].trim():req.body[field];
            }
        }
        

        if(Object.keys(updates).length===0){
            return res.status(400).json({
                success:false,
                message:"No field provided for update"
            })
        }
        
        const user = await User.findByIdAndUpdate(
            userId,
            {$set:updates},
            {
                returnDocument: 'after',
                select:"-password"
            }
        );

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            })
        }

        return res.status(200).json({
            success:true,
            message:"Profile updated successfully",
            user
        })
    }catch(err){
        return res.status(500).json({
            success:false,
            message:"failed to update profile"
        })
    }
}