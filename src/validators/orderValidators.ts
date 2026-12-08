import { body, query, validationResult } from "express-validator";
import User from "../models/User";
import Restaurant from "../models/Store";

export class orderValidators {
    static placeOrder() {
    return [
     
      body("products", "Product Items Is Required").isString(),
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
