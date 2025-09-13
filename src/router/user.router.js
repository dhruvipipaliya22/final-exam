import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";

const userRouter = express.Router();

userRouter.get("/adminonly",protect,authorizeRoles("admin"),(reqq,res)=>{
    res.json({message:"Welcome Admin !!"});
});

userRouter.get("/allusers",protect,authorizeRoles("admin","user"),(req,res)=>{
    res.json({message:"Hello Users"});
});

export default userRouter;