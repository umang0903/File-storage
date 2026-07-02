import "./src/config/env.js";
// import dotenv from "dotenv";
// dotenv.config();
import mongoose from "mongoose";

import express from "express"
import authRoutes from "./src/routes/authRoutes.js"
import {errorHandler} from "./src/middlewares/errorHandler.js"
import {connectDB} from "./src/db/db.js";
import cookieParser from "cookie-parser";
import fileRoutes from "./src/routes/fileRoutes.js"

// console.log(process.env)
const app=express();
connectDB();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use('/api/auth',authRoutes);
app.use('/api/file',fileRoutes);
app.get('/',(req,res)=>{
    res.json({status:'okie'})
});
app.use(errorHandler);
const PORT=process.env.PORT || 3000;
app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})
