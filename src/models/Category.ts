import mongoose, { Schema, model } from "mongoose";

const categorySchema = new Schema(
  {
   // restaurant_id: { type: mongoose.Types.ObjectId, ref : "restaurants",required: true },
    name: { type: String, required: true , },
    photo : {type : String , required : false},
    status : {type : Boolean ,required : true }
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

export default model("categories", categorySchema);