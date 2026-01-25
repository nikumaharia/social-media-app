import dotenv from "dotenv";
dotenv.config();
import express from 'express';
import mongoose from 'mongoose';
import cors from "cors";
import userRouter from './user.js';
import postRouter from './post.js';




const app = express();
app.use(express.json());
app.use(cors());
app.use("/user",userRouter);
app.use("/post",postRouter);


async function main(){
  await mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

  app.listen(process.env.PORT, () => {
    console.log("Server running on port", process.env.PORT);

  });
}

main();

