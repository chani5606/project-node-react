const jwt=require("jsonwebtoken")
const isManager=(req,res,next)=>{
const authHeader=req.headers.Authorization || req.headers.authorization
 if(!authHeader?.startsWith("Bearer ")){
    return res.status (401).json({message:"Unauhrized"})
 }
 const token = authHeader.split(" ")[1]
  jwt.verify(
     token,
     process.env.ACCESS_TOKEN_SECRET,
     (err,decode)=>{
         if(err) return res.status(401).json({message:"forbidden"})
         
         if(decode.standing!="Admin")return res.status(403).json({message:"this route is just for Admins "})

            req.user = decode
    next()
     }
 )
}
module.exports=isManager