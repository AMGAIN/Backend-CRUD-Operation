const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

app.use(cors());
app.use(express.json());
require("dotenv").config();
const PORT = process.env.PORT || 3000;

const productRoute = require("./routes/productRoute");
const categoryRoute = require("./routes/categoryRoute");
const userRoute = require("./routes/userRoute");

mongoose.connect('mongodb://127.0.0.1:27017/OfficialDB');

app.use("/products", productRoute);
app.use("/categories", categoryRoute);
app.use("/users",userRoute)

app.get("/", (req, res) => {
    res.send("here goes the loading.");
})

app.listen(PORT, () => {
    console.log(`Server Running on ${PORT} and in ${process.env.NODE_ENV} mode.`);
})