import mongoose from "mongoose";

export const dbConnection = ()=>{
    mongoose.connect("mongodb://localhost:27017/familytree").then(()=>{
        console.log("db connected successfully");
    }).catch((err)=>{
        console.log(`error ${err}`);
    })
}