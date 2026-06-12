const express=require("express")
const authroutes=require("./routes/auth.routes")
const http=require("http")

const cors=require("cors")
app.use(cors({
    origin:"http://localhost:3000",
    credentials:true
}))

const videoRoutes=require("./routes/video.route")
app.use("/api/video",videoRoutes)


const cookieParser=require("cookie-parser")
const app=express()
/**
 * 

const server=http.createServer((req,res)=>{


    res.writeHead(200,{"Content-Type":"text/plain"})

    res.end("Hello World")
})

 */
app.use(cookieParser()) 
app.use(express.json())

app.use("/api/auth",authroutes)

module.exports=app;