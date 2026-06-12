const mongoose =require("mongoose")

const videoSchema= new mongoose.Schema({    


    title:{
        type:"string",
        required:[true,"Title must be required"],
        minlength:[3,"Title must be at least 3 characters"],
        maxlength:[100,"Title must be less than 100 characters"],
    },
    description:{
        type:"string",
        required:[true,"Description must be required"],
        minlength:[10,"Description must be at least 10 characters"],
        maxlength:[200,"Description must be less than 200 characters"],
    },
    url:{
        type:"string",
        required:[true,"URL must be required"],
    },
    thumbnail:{
        type:"string",
        required:[true,"Thumbnail must be required"],
    },
    views:{
        type:"number",
        default:0
    },
    likes:{
        type:"number",  
        default:0
    },
    dislikes:{  
        type:"number",
        default:0
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:[true,"User must be required"],
    }


})

videoSchema.pre("save",async function (next){
    if(!this.isModified("url")){
        return next()
    }       
    try{
        const urlRegex=/^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i  
        if(!urlRegex.test(this.url)){
            throw new Error("Please enter a valid URL")
        }
        next()
    } catch (error) {
        next(error)
    }
})



const videoModel=mongoose.model("video",videoSchema)

module.exports=videoModel