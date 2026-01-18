import dotenv from "dotenv";
dotenv.config();
import express from 'express';
import mongoose from 'mongoose';
import userRouter from './user.js';
import postRouter from './post.js';


const app = express();
app.use(express.json());
app.use("/user",userRouter);
app.use("/post",postRouter);

async function main(){
    await mongoose.connect(process.env.MONGO_URL);
    app.listen(process.env.PORT);
}

main();
