const express = require('express');
const router = express.Router();
const videoController=require("../controller/video.controller")
const authMiddleware=require("../middleware/authMiddleware")    

router.post("/videos",authMiddleware,videoController.createVideo)
router.get("/videos",videoController.getAllVideos)
router.get("/videos/:id",videoController.getVideoById)
router.put("/videos/:id",authMiddleware,videoController.updateVideo)
router.delete("/videos/:id",authMiddleware,videoController.deleteVideo)
router.post("/videos/:id/like",authMiddleware,videoController.likeVideo)
router.post("/videos/:id/dislike",authMiddleware,videoController.dislikeVideo)

module.exports=router