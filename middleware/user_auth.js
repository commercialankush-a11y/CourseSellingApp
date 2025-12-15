const { JWT_User} = require("../config")
const jwt  = require("jsonwebtoken")

function userAuth(req,res,next){
    const token = req.headers.token;

    const decoded = jwt.verify(token,JWT_User)

    if(decoded){
        req.id = decoded.id;
        next();
    }else{
        res.status(403).json({
            msg:"you are not signed"
        })
    }
}

module.exports={
    userAuth
}