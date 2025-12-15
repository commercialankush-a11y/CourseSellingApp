const { Router } = require("express");
const jwt = require ("jsonwebtoken")
const userRouter = Router();
const { userModel, purchaseModel, courseModel } = require ("../db")
const { JWT_User } = require("../config")
const { userAuth } = require("../middleware/user_auth")



userRouter.post("/signup",async function(req,res){
    const {email,password,firstName,lastName} = req.body;

    const logs =   await  userModel.create({
            email:email,
            password:password,
            firstName:firstName,
            lastName:lastName
        })
    
    console.log(logs);

    res.json({
        msg:"signup"
    })
})

userRouter.post("/signin",async function(req,res){
const email = req.body.email;
const password = req.body.password;

const user = await userModel.findOne({
    email,password
})

if (user){
const token = jwt.sign({id:user._id},JWT_User)
console.log(token)
return res.json({
    token:token
})
}else {
    res.json({
        msg:"invalid crediantial"
    })
}


  
})

userRouter.get("/purchases",userAuth,async function(req,res){
   
    const userId = req.id;

    const purchases = await purchaseModel.find({
        userId
    })

    let purchasesCourseIds =[];

    for(let i =0;i<purchases.length;i++){
        purchasesCourseIds.push(purchases[i].courseId);
    }
   const coursesdata = await courseModel.find({
    _id: { $in : purchaseModel }
   })





    res.json({
        purchases,
        coursesdata
    })
})


module.exports = {
    userRouter:userRouter
}