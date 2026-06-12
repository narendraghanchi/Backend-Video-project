const mongoose=require("mongoose")


async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGO_URI)
            console.log("connect to db succesfully")
    }
    catch(err){
        console.log("Error to cannect with  mongo db,", err)
        process.exit(1)
    }
}

module.exports={connectDB}