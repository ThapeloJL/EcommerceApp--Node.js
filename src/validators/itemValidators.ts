import { body, param, query, validationResult } from "express-validator";

import Category from "../models/Category";
import Store from "../models/Store";

export class itemValidators {
  static addItem() {
    return [
      body("name", "Product Name Is Required").isString(),
      body("store_id", "Store Id Is Required")
        .isString()
        .custom(async (store_id, { req }) => {
          const store = await Store.findById(store_id);
          if (store) {
            if(req.user.type == "admin" || store.user_id == req.user.user_id)return true;
          } else {
            throw "Store Doesn\t Exist";
          }
        }),
      body("category_id", "Category Id Is Required")
        .isString()
        .custom(async (category_id) => {
         
          const category = await Category.findOne({
            _id: category_id,
          });
          if (!category) throw new Error("Category Doesn't Exist");
          return true;
        }),
      body("price", "Price Is Required").isNumeric(),
      body("status", "Status Is Required").isBoolean(),
      // body("productImages", "Product Image Is Required").custom((cover, { req }) => {
      //   if (req.files) {
      //     return true;
      //   } else {
      //     throw "File Not Uploaded";
      //   }
      // }),
    ];
  }
  static getProductsByCategory() {
    return [
      query("category_id","Category Is Required")
        .isString(),
    ];
  }
}
