import { body, query, validationResult } from "express-validator";


export class cartValidators {
    static addToCart() {
    return [
      body("products", "Product Items Must Be a JSON Array")
        .isString(),
      body("status" , "Cart Status Is Required").isString(),
      body("total", "Cart Total is  Is Required").isNumeric(),
    //   body("grandTotal", "Cart Grand Total Is Required").isNumeric(),
    //   body("deliveryCharge", "Delivery Charge Is Required").isNumeric(),
    ];
    }
}
