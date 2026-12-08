import mongoose,{ Schema, model } from "mongoose";

const trackingSchema = new mongoose.Schema({
  company : {type : String},
  tracking_no : { type : String}
});

const orderSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Types.ObjectId, ref: "users", required: true },
    products: { type: Array, required: true },
    instruction: { type: String},
    address: { type: Object, required: true },
    status: { type: String, required: true },
    total: { type: Number, required: true },
    grandTotal: { type: Number, required: true },
    deliveryCharge: { type: Number, required: true },
    payment_status: { type: Boolean, required: true },
    payment_mode: { type: String, required: true },
    tracking : trackingSchema,
    
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
    
  },
);


export default model("orders", orderSchema);


// created_at :{type : Date , required : true , default : new Date().toLocalString("en-Us" , {timeZone : "Africa/Johannesburg"})}