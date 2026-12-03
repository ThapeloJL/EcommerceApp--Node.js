import mongoose, { Schema, model } from "mongoose";

const restaurantSchema = new Schema(
  {
    user_id: { type: mongoose.Types.ObjectId, ref : "users",required: true },
    city_id: { type: mongoose.Types.ObjectId, ref : "cities",required: true },

    name: { type: String, required: true   },
    //short_name: { type: String, required: true },
    res_name : {type : String },

    cover: { type: String , required :true},
    status: { type: String, required: true },
    location : {type : Object , required : true ,},
    cuisines: { type: Array, required: true },

    openTime: { type: String, required: true },
    closeTime: { type: String, required: true },
    delivery_time: { type: Number, required: true },
    isClose: { type: Boolean, required: true, default: false },

    price: { type: Number, required: true },
    description: { type: String },
    address: { type: String, required: true },
    rating: { type: Number, default: 0 },
    totalRating: { type: Number, default: 0 },
    
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);
restaurantSchema.index({location : "2dsphere"}, {background : true})
// restaurantSchema.index({name : 1}) single field indexing , 1: ascending or -1 : descending

export default model("restaurants", restaurantSchema);
