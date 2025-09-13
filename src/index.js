import express from "express";
import cookieParser from "cookie-parser";
import connectDB from "./db/db.js";
import authrouter from "./router/auth.router.js";
import userRouter from "./router/user.router.js";
import path from "path";

connectDB();

const app=express();
const port = process.env.PORT ;

app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth",authrouter);
app.use("/api/users",userRouter);

app.get("/",(req,res)=>{
    res.send('Recipe sharing platform ....');
});

app.listen(port,(err)=>{
    !err ? console.log(`server started on port ${port}`) : null
})