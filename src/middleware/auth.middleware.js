import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/jwt.js";

export const protect = (req,res)=>{
    const token =req.cookies.token;
    if(!token){
        return res.status(401).json({message:"Not authorized , no token"});
    }
    try{
        const decoded=jwt.verify(token,JWT_SECRET);
        req.user=decoded;
        next();
    }catch(error){
        res.status(401).json({message:"Not authorized , token failed"});
    }
};