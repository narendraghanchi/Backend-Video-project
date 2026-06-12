const express = require("express")
const authcontoller=require("../controller/auth.controller")
const router=express.Router()


router.post("/register",authcontoller.registerUser)

router.post("/login",authcontoller.loginUser)

router.post("/logout",authcontoller.logoutUser)

module.exports=router;