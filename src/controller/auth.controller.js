
const userModel=require("../models/user.model")
const bcrypt=require("bcryptjs")

const jwt=require("jsonwebtoken")

async function registerUser(req,res){

    const{username,email,password,role="user"}=req.body

    const alreadyExists= await userModel.findOne({
        $or:[

            {username},{email}
        ]
    })

    if(alreadyExists){
        return res.status(409).json({
            message:"user Already Exixts"
        })
    }


    const hash= await bcrypt.hash(password,10)

    const user= userModel.create({
        username,
        email,
        password:hash,
        role
    })


    const token= jwt.sign({
        id:user._id},
        process.env.JWT_SECRETKEY,{expiresIn:"3d"}
    )

    res.cookie("token",token)


    res.status(201).json({
        message:"USer Registration Succesfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
            role:user.role
        }
    })



}



async function loginUser(req,res){


const {email,username,password}=req.body

const user = await userModel.findOne({
    $or:[
        {email},
        {username}
    ]
})

if(!user){
    return res.status(404).json({
        message:"User Not Found"
    })
}

const isMatch= await bcrypt.compare(password,user.password)

if(!isMatch){
    return res.status(401).json({
        message:"Invalid Credentials"
    })
}

const token= jwt.sign({
    id:user._id},
    process.env.JWT_SECRETKEY,{expiresIn:"3d"}
)

res.cookie("token",token)

res.status(200).json({
    message:"Login Successful",
    user:{
        id:user._id,
        username:user.username,
        email:user.email,
        role:user.role
    }
})

}



const logoutUser= async(req,res)=>{
    res.clearCookie("token")
    res.status(200).json({
        message:"Logout Successful"
    })

}

module.exports={
    registerUser,
    loginUser,
    logoutUser
}