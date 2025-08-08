const mongoose=require('mongoose')

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        lowercase:true,
        trim:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
 role:{
        type:String,
        enum:['user','admin'],
        default:"user"
    },
    createdAt:{
        type:Date,
        default:Date.now
    },
    adress:{
        type:String,
        required:true
    },
     borrowedBooks:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Book'
        }
    ],
})

const users=mongoose.model('User',userSchema)

module.exports=users