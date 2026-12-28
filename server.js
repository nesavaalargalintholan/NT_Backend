import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import blogRoutes from "./routes/Blogs.js";

const app = express();

// ===== Middleware =====
app.use(cors());
app.use(express.json());

// ===== Routes =====
app.use("/blogs", blogRoutes);

// ===== Health Check =====
app.get("/", (req, res) => {
  res.send("Thari API is running 🚀");
});

// ===== MongoDB Connection (Local / Atlas) =====
const PORT = process.env.PORT || 5000;

const MONGO_URI =
  process.env.NODE_ENV === "production"
    ? process.env.MONGO_URI_ATLAS
    : process.env.MONGO_URI_LOCAL;

console.log(
  `🔗 Using: ${process.env.NODE_ENV === "production" ? "Atlas" : "Local Compass"}`
);

try {
  await mongoose.connect(MONGO_URI);
  console.log("✅ MongoDB connected");
  app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));
} catch (err) {
  console.error("❌ MongoDB error:", err);
}