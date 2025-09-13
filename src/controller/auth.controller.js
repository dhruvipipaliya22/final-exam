import { JWT_EXPIRES, JWT_SECRET } from "../config/jwt.js";
import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken"

export const genrateToken = (user) => {
    return jwt.sign({
        id: user._id,
        username: user.username,
        role: user.role
    },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES });
};

export const registerUser = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;
        const userexists = await User.findOne({ email });
        if (userexists) return res.status(400).json({ message: "User already exists !!" });

        const user = await User.create({ username, email, password, role });

        res.status(201).json({
            message: "User registered successfully !!",
            user: { id: user._id, username: user.username, email: user.email, role: user.role }
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne(email);
        if (!user) {
            return res.status(400).json({ message: "Invalid credentials !!" });
        }
        const ismatch = await User.matchPassword(password);
        if (!ismatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        const token = generateKey(user);
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000,
        });
        res.json({
            message: "Login is Successfully !!",
            user: {
                id: user._id,
                username: user.username,
                role: user.role
            }
        });
    }catch(err){
        res.status(500).json({message:"login is not found!!!",error:err.message});
    }
};

export const logoutUser= (req,res)=>{
    res.clearCookie("token");
    res.json({message:"logout successfuly!!"});
};