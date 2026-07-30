const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Placement = require("./models/Placement");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/placementdb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", async (req, res) => {
    const data = await Placement.find();
    res.json({ data });
});

app.post("/create", async (req, res) => {
    try {
        const place = new Placement(req.body);
        await place.save();

        res.json({
            success: true,
            message: "Data Added Successfully"
        });
    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
});

app.put("/update/:id", async (req, res) => {
    await Placement.findByIdAndUpdate(req.params.id, req.body);

    res.json({
        message: "Updated Successfully"
    });
});

app.delete("/delete/:id", async (req, res) => {
    await Placement.findByIdAndDelete(req.params.id);

    res.json({
        message: "Deleted Successfully"
    });
});

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});