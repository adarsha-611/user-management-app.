
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config();

console.log("MongoDB URI loaded:", Boolean(process.env.MONGO_URI));

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("User Management API is running");
});

const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
