import mongoose, { Schema, model } from "mongoose";

const subcategorySchema = new mongoose.Schema(
  {
    category_id: {
      type: mongoose.Types.ObjectId,
      ref: "categories",
      required: true,
    },
    name: { type: String, required: true },
    photo: { type: String, required: false },
    status: { type: Boolean, required: true },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

export default model("sub_categories", subcategorySchema);
