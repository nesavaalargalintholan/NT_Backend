import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    comment_en: { type: String, required: true },
    comment_ta: { type: String, required: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    published: { type: Boolean, default: true },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Blog = mongoose.model("Blog", blogSchema);

export default Blog;