
export const authorizeRoles =(...roles)=>{
    return (req,res,next)=>{
        if(!roles.includes(req.params.role)){
            return res.status(404).json({message:"Access Denied: Insufficient role"});
        }
        next();
    }
}