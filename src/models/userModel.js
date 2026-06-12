

const mongoose=require("mongoose")


const userSchema= new mongoose.Schema({
    username:{
        type:"string",
        required:[true,"Username must be required"],
        minlength:[3,"Username must be at least 3 characters"],
        maxlength:[20,"Username must be less than 20 characters"],
        unique:true

    },
    email:{
        type:"string",
        lowercase:[true,"Email must be in lowercase"],
        required:[true,"Email must be required"],
        unique:[true,"Email must be unique"],
        match:["/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/","Please enter a valid email address"],
        trim:true,
    },

    password:{
        type:"string",
        required:[true,"Password must be required"],
        minlength:[6,"Password must be at least 6 characters"],
        maxlength:[100,"Password must be less than 100 characters"],
        select:false,
    },

    role:{
        type:"string",
        enum:["user","admin"],
        default:"user",

    }

})

userSchema.pre("save",async function (next){
    if(!this.isModified("password")){
        return next()
    }

    try{
        const salt=await bcrypt.genSalt(10)
        this.password=await bcrypt.hash(this.password,salt)
        next()
    } catch (error) {
        next(error)
    }
})

userSchema.methods.comparePassword=async function (assword){
    return await bcrypt.compare(password,this.password)
}


const userModel=mongoose.model("user",userSchema)

module.exports=userModel