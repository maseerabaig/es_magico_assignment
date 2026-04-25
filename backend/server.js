require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const authRoutes = require("./routes/authRoutes");
const projectRoutes = require("./routes/projectRoutes");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// app.get("/", (req, res) => {
//   res.send("ES Magico Backend Running");
// });
app.get("/", (req, res) => {
  console.log("ROOT HIT");
  res.send("ES Magico Backend Running");
});

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    // app.listen(process.env.PORT || 5000, () => {
    //   console.log("Server running");
    // });
    const PORT = process.env.PORT || 5001;

    app.listen(PORT, () => {
    console.log("Server running on port", PORT);
});
  })
  .catch((err) => console.log(err));