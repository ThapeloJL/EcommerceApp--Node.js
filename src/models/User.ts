import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
     type: { type: String, required: true },
    email_verified: { type: Boolean, required: true, default: false },
    verification_token: { type: String, required: false },
    verification_token_time: { type: Date, required: true },
    reset_password_token: { type: String, required: false},
    reset_password_token_time: { type: Date, required: false },
    mobile: { type: String, required: true },
    photo :{type : String , required : false},
    password: { type: String, required: true },
    status: { type: String, required: true },
    // uuid : [{type : String}]
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

export default model("users", userSchema);

