import mongoose, { Schema, model } from "mongoose";

const ItemSchema = new Schema(
  {
    restaurant_id: {
      type: mongoose.Types.ObjectId,
      ref: "restaurants",
      required: true,
    },
    category_id: {
      type: mongoose.Types.ObjectId,
      ref: "categories",
      required: true,
    },
    description: { type: String },
    cover: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    veg: { type: Boolean, required: true, default: false },
    status: { type: Boolean, required: true, default: false },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

export default model("items", ItemSchema);
