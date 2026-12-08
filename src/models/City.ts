import mongoose, { Schema, model } from "mongoose";

const citySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    status: { type: String, required: true , },
    lat : {type : Number , required : true},
    lng: {type : Number , required : true}
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

export default model("cities", citySchema);