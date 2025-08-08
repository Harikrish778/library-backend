const jwt=require('jsonwebtoken')


const jwtmiddleware=(req,res,next)=>{
    try{
        const token=req.headers.authorization.split(" ")[1]
        const user=jwt.verify(token,process.env.Key)
        console.log(user)
        req.payload={userId:user.userId,role:user.role}
        next()
    }

    catch(err){
        res.status(400).json(err)
    }
}

module.exports=jwtmiddleware
