// console.log("hello dheeraj");
const express=require('express');
const connection=require('./config/db');
const dotenv=require('dotenv');
// const cors=require("cors");

const app=express();

app.use(express.json());
// app.use(cors());

dotenv.config();

app.use("/students",require("./Routers/StudentRouter"));
  
connection();

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port : ${process.env.PORT}`);
});
