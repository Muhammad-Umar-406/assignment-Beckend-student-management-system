import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import studentRoutes from "./src/routes/studentRoutes.js";
import authRoutes from "./src/routes/authRoutes.js";

dotenv.config();


connectDB();

const app = express();

app.use(express.json());

app.use("/api/students", studentRoutes);

app.use("/api/auth", authRoutes);  

app.get("/", (req, res) => {
  res.send("Student Management System Running");
});

const PORT = process.env.PORT || 8500;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});