const isRecruiter = (req,res,next)=>{
    if((req.user && req.user.role==='recruiter')){
        next();
    }else{
        return res.status(403).json({
            messsage:"Access Denied: Only recruiter can perform this task",
            success:false
        })
    }
};
export default isRecruiter;