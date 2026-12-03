import mongoose,{ Schema, model } from "mongoose";

const orderSchema = new Schema(
  {
    user_id: { type: mongoose.Types.ObjectId, ref: "users", required: true },
    restaurant_id: { type: mongoose.Types.ObjectId, ref: "restaurants", required: true },
    order: { type: String, required: true },
    instruction: { type: String},
    address: { type: Object, required: true },
    status: { type: String, required: true },
    total: { type: Number, required: true },
    grandTotal: { type: Number, required: true },
    deliveryCharge: { type: Number, required: true },
    payment_status: { type: Boolean, required: true },
    payment_mode: { type: String, required: true },
    // createdAt : { type: Date, required: true, default: Date.now },
    // updatedAt : {type: Date, required: true, default: Date.now},
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
    toJSON: { virtuals: true },
  },
);

orderSchema.virtual("created_at_local").get(function () {
  return this.created_at.toLocaleString("en-ZA", {
    timeZone: "Africa/Johannesburg",
  });
}); 

export default model("orders", orderSchema);


// created_at :{type : Date , required : true , default : new Date().toLocalString("en-Us" , {timeZone : "Africa/Johannesburg"})}