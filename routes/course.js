const { Router } = require("express");
const { userAuth } = require("../middleware/user_auth")

const {purchaseModel,courseModel } = require("../db")
const courseRouter = Router();


courseRouter.post("/purchase",userAuth,async function(req,res){
   
   const userID= req.id
    const courseId = req.body.courseId;

    const log = await purchaseModel.create({
        userID,courseId
    })
console.log(log);


    res.json({
        msg:"you have successfully bought course"
    })
})

courseRouter.get("/preview",async function(req,res){
   
   const course = await courseModel.find({})
   
   console.log(course);
    res.json({
        course
    })
})

module.exports = {
    courseRouter: courseRouter
}