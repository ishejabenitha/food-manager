import mongoose from "mongoose";
import connect from "./conn.js";
const ManagerSchema = new mongoose.Schema({
    managerId: {
        type: Number,
        required: true
    },
    userName: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
}, { timestamps: true });

const Manager = mongoose.model("Managers", ManagerSchema);

export default Manager;