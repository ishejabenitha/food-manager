import express from "express";
import connect from "./conn.js";
import managerRoute from "./managerRoute.js";
import Food from "./foodSchema.js";
import foodRoute from "./foodRoute.js";

connect();

const app = express();
app.use(express.json());


app.use("/", managerRoute);
app.use("/", foodRoute);

app.listen(4000, () => {
    console.log(`server is running on port on http://localhost:4000`);
});