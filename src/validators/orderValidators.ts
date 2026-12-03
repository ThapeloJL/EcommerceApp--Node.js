import { body, query, validationResult } from "express-validator";
import User from "../models/User";
import Restaurant from "../models/Restaurant";

export class orderValidators {
    static placeOrder() {
    return [
      body("restaurant_id", "Restaurant Id Is Required").isString().custom(
        (restaurant_id, {req})=>{
            return Restaurant.findById(restaurant_id).then((restaurant)=>{
                if(restaurant){
                    req.restaurant = restaurant;
                    return true
                }else{
                    throw("Restraurant Doesn\'t Exist")
                }
            }).catch((e)=>{
                throw new Error(e)
            })
        }
      ),
      body("order", "Order Items Is Required").isString(),
      body("address", "Address Is Required").isString(),
      body("status" , "Order Status Is Required").isString(),
      body("payment_status", "Payment Status Is Required").isBoolean(),
      body("payment_mode" , "Payment Mode is Required").isString(),
      body("total", "Order Total is  Is Required").isNumeric(),
      body("grandTotal", "Order Grand Total Is Required").isNumeric(),
      body("deliveryCharge", "Delivery Charge Is Required").isNumeric(),
    ];
    }
}
