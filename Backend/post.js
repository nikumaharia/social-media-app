import {Router} from 'express';
import { postModel } from './db.js';
import {auth} from './middleware.js';

const postRouter = Router();


postRouter.get("/feed", async (req, res) => {
  try {
    const posts = await postModel
      .find({})
      .sort({ createdAt: -1 })
      .populate("userId", "username firstName lastName");

    res.json({
      posts
    });
  } catch (e) {
    res.status(500).json({
      message: "Failed to fetch feed",
      error: e.message
    });
  }
});

postRouter.use(auth);

postRouter.post('/create',async (req,res)=>{
    const {img,caption} = req.body;
    console.log(req.body)
    const post = await postModel.create({
        userId : req.userId,
        img,
        caption,
        createdAt: new Date()
    });
    res.json({
       message: "Post has been created",
       post
    })
})

//Revise
postRouter.delete('/delete/:id',async(req,res)=>{
    const postId = req.params.id;
    const post = await postModel.findById(postId);
    if(!post){
        return res.status(404).json({
            message : "Post not found"
    })
    }

if (post.userId.toString() !== req.userId) {
    return res.status(403).json({ message: "Not allowed" });
  }

  await postModel.findByIdAndDelete(postId);

  res.json({ message: "Post deleted successfully" });

})

postRouter.put('/like/:id',async(req,res)=>{
    const postId = req.params.id;
    const userId = req.userId;// getting this by auth

    const post = await postModel.findById(postId);
    if(!post){
        return res.status(404).json({
            message:"Post not found"
        })
    }

    //already liked
    const alreadyliked = post.likes.includes(userId);

    if(alreadyliked){
        await postModel.findByIdAndUpdate(postId,{$pull:{likes:userId}});
        return res.json({
            message:"Unlike"
        })
    }
    else{
        await postModel.findByIdAndUpdate(postId,{$addToSet:{likes:userId}});
        return res.json({
            message:"Like"
        })
    }
})

//cooment 
postRouter.post('/comment/:id',async(req,res)=>{
    const postId = req.params.id;
    const userId = req.userId;
    const {text} = req.body;

    if(!text){
        return res.status(400).json({
            message :"Comment cannot be empty"
        })
    }

    await postModel.findByIdAndUpdate(postId,{
      $push:{
        comments:{
            userId,
            text,
            createdAt: new Date()
        }
      }
    },
    {new : true}
)
    res.json({
        message:"Commented Successfully"
    })

})



export default postRouter