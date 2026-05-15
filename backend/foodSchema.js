import mongoose from "mongoose";
import connect from "./conn.js";
import foodRoute from "./foodRoute.js"
const FoodSchema = new mongoose.Schema({
    food_Id:{
        type:Number,
        required:true
    },
    food_Name:{
        type:String,
        required:true

    },
    food_OwnerName:{
        type:String,
        required:true
    }
    },
     {timestamps:true}
    );


const Food =mongoose.model("Foods", FoodSchema)
export default Food;