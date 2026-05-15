import mongoose from "mongoose";
import express from "express";
const conn =()=>{
    try{

    
    const connect=mongoose.connect("mongodb://localhost:27017/GTTI");
    console.log("connected to database");
    return connect;
}

catch(err){
    console.log(err);
}
}
conn();
export default conn;