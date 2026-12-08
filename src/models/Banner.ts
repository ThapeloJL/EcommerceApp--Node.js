import mongoose, { Schema, model } from "mongoose";

const bannerSchema = new mongoose.Schema(
  {
    banner: { type: String, required: true },
    // restaurant_id: { type: mongoose.Types.ObjectId, ref : "restaurants" },
    status: { type: Boolean, required: true  , default : true},
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

export default model("banners", bannerSchema);