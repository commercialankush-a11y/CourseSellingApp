const { JWT_Admin} = require("../config")
const jwt  = require("jsonwebtoken");

async function  adminAuth(req,res,next){
    const token = req.headers.token;

    const decoded = await jwt.verify(token,JWT_Admin)

    if(decoded){
        req.userid = decoded.id
        next();
    }else{
        res.status(403).json({
            msg:"you are not signed"
        })
    }
}

module.exports={
    adminAuth
}