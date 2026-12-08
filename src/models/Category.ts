import mongoose, { Schema, model } from "mongoose";

const categorySchema = new mongoose.Schema(
  {

    store_id: { type: Schema.Types.ObjectId, ref: "stores", required: true },
    name: { type: String, required: true , },
    photo : {type : String , required : false},
    status : {type : Boolean ,required : true }
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

export default model("categories", categorySchema);