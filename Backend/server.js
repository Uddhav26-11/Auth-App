const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/jwtDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// 🔥 ADD THIS
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Backend Running 🔥");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});