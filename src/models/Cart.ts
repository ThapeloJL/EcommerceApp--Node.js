import mongoose,{ Schema, model } from "mongoose";

const cartSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Types.ObjectId,
      ref: "users",
      required: true,
      unique: true,
    },
    products : {type : Array, required :true },
    instruction: { type: String},
    //address: { type: Object, required: true },
    status: { type: String, required: true },
    total: { type: Number, required: true },
    // grandTotal: { type: Number, required: true },
    // deliveryCharge: { type: Number, required: true },
    
    // createdAt : { type: Date, required: true, default: Date.now },
    // updatedAt : {type: Date, required: true, default: Date.now},
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
   
  },
);


export default model("cart", cartSchema);