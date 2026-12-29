import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    // ===== Type: Comment (இல்ல) Link =====
    type: {
      type: String,
      enum: ["comment", "link"],
      default: "comment",
    },

    // ===== Comment (EN + TA) =====
    comment_en: { type: String, default: "" },
    comment_ta: { type: String, default: "" },
    rating: { type: Number, min: 1, max: 5, default: 5 },

    // ===== Social Link =====
    platform: {
      type: String,
      enum: ["youtube", "instagram", "facebook", "website", ""],
      default: "",
    },
    link: { type: String, default: "" },
    link_title: { type: String, default: "" },     // Link-ன் Title (EN)
    link_title_ta: { type: String, default: "" },  // Link-ன் Title (TA)

    published: { type: Boolean, default: true },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Blog = mongoose.model("Blog", blogSchema);

export default Blog;