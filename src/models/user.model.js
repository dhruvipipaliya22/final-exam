import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    },
    recipes:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Recipe"
    }]
},{timestamps:true});

userSchema.pre("save",async function (next){
    if(!this.isModified("password")) return next();
    try{
        this.password=await hashPassword(this.password);
        next();
    }catch(err){
        next(err);
    }
});

userSchema.methods.metchPassword = async function (enteredPassword){
    return await comparePassword(enteredPassword,this.password);
};

export const User = mongoose.model("User",userSchema);