import express from "express";
import Manager from "./managerSchema.js";
import connect from "./conn.js";
const router = express.Router();
router.post("/addmanager", async (req, res) => {
    try {
        console.log("received request body:", req.body);
        const { managerId, userName, password } = req.body;
        if (!managerId || !userName || !password) {
            return res.status(403).json({
                message: "All fields are required"
            });
        }
        const manager = await Manager.create({
            managerId,
            userName,
            password
        });
        return res.status(201).json({
            message: "Manager added successfully",
            manager
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
});
router.put("/update/:_id", async (req, res) => {
    try {
        const { _id } = req.params;
        const { managerId, userName, password } = req.body;

        const manager = await Manager.findByIdAndUpdate(
            _id,
            { managerId, userName, password },
            { new: true }
        );

        if (!manager) {
            return res.status(404).json({
                message: "Manager not found",
                manager
            });
        }
return res.status(200).json({
            message: "Manager updated successfully",
            manager
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
});
router.get("/getmanager/:_id", async (req, res) => {
    try {
        const { _id } = req.params;

        const manager = await Manager.findById(_id);

        if (!manager) {
            return res.status(404).json({
                message: "Manager not found"
            });
        }

        return res.status(200).json({
            message: "Manager retrieved successfully",
            manager
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
});
router.delete('/delete/:_id', async(req, res) => {
    try {
       
        const { _id } = req.params;

        await Manager.findByIdAndDelete(_id);
        return res.status(200).json({ message: 'Manager deleted succesfully'})

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error'})
    }
});
   

export default router;