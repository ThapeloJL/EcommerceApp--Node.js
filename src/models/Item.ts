import mongoose, { Schema, model } from "mongoose";

const metricsSchema = new mongoose.Schema({
  orders: {type : Number},
  ratings : {type : Number},
})
const sizeSchema = new mongoose.Schema({
  size : {type: String},
  sku : {type : String},
  price : {type : Number},
  stock_unit : {type : Number}
})
const variationsSchema = new mongoose.Schema({
  type : {type : String},
  images :[{type : String}],
  sku : {type : String},
  price : {type : Number},
  stock_unit : { type : Number},
  size: [sizeSchema]
})

const itemSchema = new mongoose.Schema(
  {
    store_id: { type: mongoose.Types.ObjectId, ref: "stores", required: true },
    category_id: {
      type: mongoose.Types.ObjectId,
      ref: "categories",
      required: true,
    },
    sub_category_id: {
      type: mongoose.Types.ObjectId,
      ref: "sub_categories",
      required: false,
    },
    name: { type: String, required: true },
    description: { type: String },
    specifications: { type: Object },
    images: [{ type: String }],
    sku: { type: String },
    price: { type: Number },
    stock_unit: { type: String },
    metrics: { metricsSchema },
    variations: { variationsSchema },
    status: { type: Boolean, required: true },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

export default model("inventory", itemSchema)
