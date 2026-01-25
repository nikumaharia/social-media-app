import mongoose, { now } from "mongoose";

//console.log("MONGO_URL =", process.env.MONGO_URL);

//mongoose.connect(process.env.MONGO_URL);


const Schema = mongoose.Schema;
const ObjectId = mongoose.Schema.Types.ObjectId;
const userSchema = new Schema({
    email: {type:String,unique:true},
    password:String,
    firstName:String,
    lastName:String,
    bio: { type: String, default: "" },
    profilePic: { type: String, default: "" },
    username:{type:String,unique:true},
    followers: [{ type: ObjectId, ref: "users" }],
    following: [{ type: ObjectId, ref: "users" }]

})

const postSchema = new Schema({
    img: String,
    caption:String,
    userId:{type : ObjectId,ref:"users"},
    comments :[{
        text:String,
        userId : {type:ObjectId,ref:"users"},
        createdAt : {type:Date,default:Date.now}
    }],
    likes : [{type:ObjectId,ref:"users"}],
    createdAt : {type:Date,default:Date.now}
})

const userModel = mongoose.model('users',userSchema);
const postModel = mongoose.model('posts',postSchema);
export {
    userModel,postModel
}
