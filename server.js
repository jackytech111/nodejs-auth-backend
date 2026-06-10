import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./database/db.js";
import authRoutes from "./routes/auth-route.js";
import homeRoutes from "./routes/home-route.js";
import adminRoutes from "./routes/admin-route.js";
import uploadImageRoutes from "./routes/image-route.js";

dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/home", homeRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/image", uploadImageRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
