import express from "express";
import Food from "./foodSchema.js";
import connect from "./conn.js";
const router = express.Router();
router.post("/addfood", async (req, res) => {

    try {

        console.log("received request body:", req.body);

        const { food_Id, food_Name, food_OwnerName } = req.body;

        if (!food_Id || !food_Name || !food_OwnerName) {

            return res.status(403).json({
                message: "All fields are required"
            });
        }

        const food = await Food.create({
            food_Id,
            food_Name,
            food_OwnerName
        });

        return res.status(201).json({
            message: "Food item added successfully",
            food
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

        const { food_Id, food_Name, food_OwnerName } = req.body;

        const food = await Food.findByIdAndUpdate(
            _id,
            {
                food_Id,
                food_Name,
                food_OwnerName
            },
            { new: true }
        );

        if (!food) {

            return res.status(404).json({
                message: "Food item not found"
            });
        }

        return res.status(200).json({
            message: "Food item updated successfully",
            food
        });

    } catch (err) {

        console.error(err);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});
router.get("/getfood/:_id", async (req, res) => {

    try {

        const { _id } = req.params;

        const food = await Food.findById(_id);

        if (!food) {

            return res.status(404).json({
                message: "Food item not found"
            });
        }

        return res.status(200).json({
            message: "Food item retrieved successfully",
            food
        });

    } catch (err) {

        console.error(err);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.get("/foods", async (req, res) => {

    try {

        const foods = await Food.find();

        return res.status(200).json({
            message: "Foods retrieved successfully",
            foods
        });

    } catch (err) {

        console.error(err);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});
router.delete("/delete/:_id", async (req, res) => {

    try {

        const { _id } = req.params;

        const food = await Food.findByIdAndDelete(_id);

        if (!food) {

            return res.status(404).json({
                message: "Food item not found"
            });
        }

        return res.status(200).json({
            message: "Food item deleted successfully",
            food
        });

    } catch (err) {

        console.error(err);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

export default router;