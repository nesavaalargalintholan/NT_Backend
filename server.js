import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import blogRoutes from "./routes/Blogs.js";

const app = express();

// ===== CORS — Allowed Origins (ES7) =====
const allowedOrigins = [
  "https://nt-frontend-kappa.vercel.app",
  "https://nt-backend-riig.onrender.com",
  "https://nt-admin-pi.vercel.app",
  "http://localhost:5000",
  "http://localhost:5173",
  "http://localhost:5174",
];

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);          // Postman / Mobile
    if (allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

// ===== Routes =====
app.use("/blogs", blogRoutes);

// ===== Health Check =====
app.get("/", (req, res) => {
  res.send("Thari API is running 🚀");
});

// ===== MongoDB Connection =====
const PORT = process.env.PORT || 5000;

const MONGO_URI =
  process.env.NODE_ENV === "production"
    ? process.env.MONGO_URI_ATLAS
    : process.env.MONGO_URI_LOCAL;

const envLabel = process.env.NODE_ENV === "production" ? "Atlas" : "Local Compass";
console.log(`🔗 Using: ${envLabel}`);

try {
  await mongoose.connect(MONGO_URI);
  console.log("✅ MongoDB connected");
  app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));
} catch (err) {
  console.error("❌ MongoDB error:", err);
}