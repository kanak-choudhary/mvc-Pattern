const express=require("express")
const User = require("../models/users")
const staticRoute=express.Router()

staticRoute.get("/",async(req,res)=>{
    
    const alluser=await User.find({})
    return res.render("home",{users:alluser})
})

module.exports=staticRoute;
