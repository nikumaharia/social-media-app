import jwt from "jsonwebtoken";
function auth(req,res,next){
    const token = req.headers.authorization;
    const JWT_SECRET = process.env.JWT_SECRET;
    if(!token){
        return res.status(403).json({
            message : "Unauthorized"
        })
    }
    jwt.verify(token,JWT_SECRET,(err,data)=>{
        if(err){
            return res.status(403).json({
            message : "Unauthorized"
        })
        }
        else{
            req.userId = data.id;
            next();
        }
    })
}

export {
    auth
}