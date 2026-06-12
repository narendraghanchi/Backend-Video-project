const videoModel=require("../models/videoModel")
const userModel=require("../models/userModel")  
const {uploadFile}=require("../service/imagekit.service")

exports.createVideo=async (req,res)=>{
    try{
        const {title,description,url,thumbnail}=req.body
        const userId=req.user._id

       


        const video=await videoModel.create({
            title,
            description,    
            url,
            thumbnail,
            user:userId
        })
        res.status(201).json({
            success:true,
            message:"Video created successfully",
            video
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

exports.getAllVideos=async (req,res)=>{
    try{
        const videos=await videoModel.find().populate("user","username")
        res.status(200).json({
            success:true,
            message:"Videos fetched successfully",
            videos
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

exports.getVideoById=async (req,res)=>{
    try{
        const videoId=req.params.id
        const video=await videoModel.findById(videoId).populate("user","username")
        if(!video){
            return res.status(404).json({
                success:false,
                message:"Video not found"
            })
        }
        res.status(200).json({
            success:true,
            message:"Video fetched successfully",
            video
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

exports.updateVideo=async (req,res)=>{
    try{
        const videoId=req.params.id
        const {title,description,url,thumbnail}=req.body
        const video=await videoModel.findById(videoId)
        if(!video){
            return res.status(404).json({
                success:false,
                message:"Video not found"
            })
        }
        const updatedVideo=await videoModel.findByIdAndUpdate(videoId,{title,description,url,thumbnail},{new:true})
        res.status(200).json({
            success:true,
            message:"Video updated successfully",
            video:updatedVideo
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

exports.deleteVideo=async (req,res)=>{
    try{
        const videoId=req.params.id
        const video=await videoModel
        .findById(videoId)
        if(!video){
            return res.status(404).json({
                success:false,
                message:"Video not found"
            })
        }
        await videoModel.findByIdAndDelete(videoId)
        res.status(200).json({
            success:true,
            message:"Video deleted successfully"
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

exports.likeVideo=async (req,res)=>{
    try{
        const videoId=req.params.id
        const video=await videoModel.findById(videoId)
        if(!video){
            return res.status(404).json({
                success:false,
                message:"Video not found"
            })
        }   
        video.likes+=1
        await video.save()
        res.status(200).json({
            success:true,
            message:"Video liked successfully",
            video
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }   
}

exports.dislikeVideo=async (req,res)=>{     
    try{
        const videoId=req.params.id
        const video=await videoModel.findById(videoId)
        if(!video){
            return res.status(404).json({
                success:false,
                message:"Video not found"
            })
        }   
        video.dislikes+=1
        await video.save()
        res.status(200).json({
            success:true,
            message:"Video disliked successfully",
            video
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }   
}

module.exports={
    createVideo,
    getAllVideos,
    getVideoById,
    updateVideo,
    deleteVideo,
    likeVideo,
    dislikeVideo
}   