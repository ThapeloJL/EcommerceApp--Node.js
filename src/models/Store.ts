import mongoose, { Schema, model } from "mongoose";

const storeSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Types.ObjectId, ref : "users",required: true },
    city_id: { type: mongoose.Types.ObjectId, ref : "cities",required: true },
    name: { type: String, required: true},
    description: { type: String },
    cover: { type: String , required : false},
    status: { type: String, required: true },
    location : {type : Object , required : true ,},
    address: { type: String, required: true },
    openTime: { type: String, required: false},
    closeTime: { type: String, required: false},
    isClose: { type: Boolean, required: true, default: false },
    // rating: { type: Number, default: 0 },
    // totalRating: { type: Number, default: 0 },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);


export default model("stores", storeSchema);
