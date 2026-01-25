import {Router} from 'express';
import { postModel, userModel } from './db.js';
import bcrypt from 'bcrypt';  
import jwt from 'jsonwebtoken';
import {z} from "zod";
import {auth} from './middleware.js'


const userRouter = Router();


userRouter.post('/signup',async(req,res)=>{
    // console.log("Signup API hit ✅");
    // console.log(req.body);

    const required = z.object({
        email : z.string().min(5).max(100).email(),
        firstName : z.string().min(3).max(100),
        lastName : z.string().min(3).max(100),
        password : z.string().min(3).max(100),
        username : z.string().min(3).max(100)
    })

    const parsed = required.safeParse(req.body);
    if(!parsed.success){
        return res.status(400).json({
            message:"INCORRECT FORMAT",
            error:parsed.error
        })
    }

    const {username,email,password,firstName,lastName} = req.body;
    try{const hashpassword = await bcrypt.hash(password,10);      
    await userModel.create({
        email,password : hashpassword,firstName,lastName,username
    })}
 
    catch (e){
    return res.status(500).json({
        message: "Signup failed",
        error: e.message
    });
    }


    res.json({
        message:"Account has been created"
    })
})

userRouter.post('/login',async (req,res)=>{
    const {email,password} = req.body;
    const JWT_SECRET = process.env.JWT_SECRET;
    const user = await userModel.findOne({
        email:email,
    })
    if(!user){
        return res.json({
            message:"Email does not exist "
        })
    }

    const matchpassword =  bcrypt.compare(password,user.password);
    //console.log("JWT_SECRET:", process.env.JWT_SECRET);
    if(matchpassword){
        const token = jwt.sign({id:user._id},JWT_SECRET);
        res.json({
            token:token
        })
    }
    else{
         res.status(403).json({
            message:"Invalid Credentials"
        })
    }
})

userRouter.get('/profile/:id',async (req,res)=>{
    const userId = req.params.id;
    const user =await userModel.findById(userId);
    if(!user){
        return res.status(404).json({
            message:"User not found"
        })
    }

    const posts = await postModel.find({userId}).sort({createdAt:-1});
    let totallikes = 0;
    posts.forEach(p => {
        totallikes += p.likes.length
    });
    res.json({
        user:{
            id: user._id,
            username: user.username,
            name: `${user.firstName} ${user.lastName}`,
            bio: user.bio,
            profilePic: user.profilePic,
            followersCount: user.followers.length,
            followingCount: user.following.length,
        },
        posts,
        totallikes,
    })
})

userRouter.use(auth);

userRouter.put('/profile',async(req,res)=>{
    const {bio,profilePic} = req.body;

    const updatedUser = await userModel.findByIdAndUpdate(
        req.userId, {bio,profilePic}, {new:true}).select("username firstName lastName bio profilePic followers following");
    
    res.json({
        message:"Profile updated",
        user : updatedUser,
    })
})

userRouter.put('/follow/:id',async(req,res)=>{
    const targetId = req.params.id;
    const myId = req.userId;//getting by auth

    if(targetId==myId){
        return res.status(400).json({
            message:"You cannot follow yourself"
        })
    }

    await userModel.findByIdAndUpdate(targetId,{$addToSet:{followers:myId}});
    await userModel.findByIdAndUpdate(myId,{$addToSet:{following:targetId}});

    res.json({
        message:"Followed Successfully"
    })
})

userRouter.put('/unfollow/:id',async(req,res)=>{
    const targetId = req.params.id;
    const myId = req.userId;//getting by auth

    await userModel.findByIdAndUpdate(targetId,{$pull:{followers:myId}});
    await userModel.findByIdAndUpdate(myId,{$pull:{following:targetId}});

    res.json({
        message:"Unfollowed Successfully"
    })
})


export default userRouter;
