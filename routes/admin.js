const { Router } = require("express");
const adminRouter = Router();
const { adminModel, courseModel }  = require("../db");
const jwt = require("jsonwebtoken");
const { JWT_Admin } = require("../config");
const { adminAuth } = require("../middleware/admin_auth")

adminRouter.post("/signup", async function(req,res){
   
  const {email,password,firstName,lastName} = req.body;

  await  adminModel.create({
        email:email,
        password:password,
        firstName:firstName,
        lastName:lastName
    })
   
   
    res.json({
        msg:"admin signup"
    })
})

adminRouter.post("/signin",async function(req,res){
   const email = req.body.email;
   const password = req.body.password;

   const admin = await adminModel.findOne({
    email:email
   })

   if (admin){
    const token = jwt.sign({id:admin._id},JWT_Admin);
    console.log(token);
    return res.json({
        token: token
    })
    
   }else{
    res.json({
        msg : "invalid credential"
    })
   }

    res.json({
        msg:"admin signin"
    })
})

adminRouter.post("/course",adminAuth,async function(req,res){
   
   const adminId = req.userid;
const { title,description,price,imageUrl,creatorId } = req.body;

const course = await courseModel.create({
     title: title,
    description: description,
    price: price,
    imageUrl: imageUrl,
    creatorId: adminId
})
   
   
    res.json({
        msg:"cousre created",
        cousreid:course._id
    })
})

adminRouter.put("/course",adminAuth,async function(req,res){
   
   const adminId = req.userid;
const { title,description,price,imageUrl,courseId } = req.body;

const course = await courseModel.updateOne({
    _id:courseId,
    creatorId:adminId
},{
     title: title,
    description: description,
    price: price,
    imageUrl: imageUrl,
})
   
   
    res.json({
        msg:"cousre course updated",
        cousreid:course._id
    })
})



adminRouter.get("/course/bulk",adminAuth,async function(req,res){
   
   const adminId = req.userid;

   const course = await courseModel.find({
    creatorId:adminId
   })
   console.log(course);
    res.json({
        
        course
    })
})


module.exports = {
    adminRouter:adminRouter
}