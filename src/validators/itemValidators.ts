import { body, param, query, validationResult } from "express-validator";
import Restaurant from "../models/Restaurant";
import Category from "../models/Category";

export class itemValidators {
  static addItem() {
    return [
      body("name", "Item Name Is Required").isString(),
      body("restaurant_id", "Restaurant Id Is Required")
        .isString()
        .custom(async (restaurant_id) => {
          const restaurant = await Restaurant.findById(restaurant_id);
          if (!restaurant) throw new Error("Restaurant Doesn't Exist");
          return true;
        }),
      body("category_id", "Category Id Is Required")
        .isString()
        .custom(async (category_id, { req }) => {
          const category = await Category.findOne({
            _id: category_id,
            restaurant_id: req.body.restaurant_id,
          });
          if (!category) throw new Error("Category Doesn't Exist");
          return true;
        }),
      body("price", "Price Is Required").isNumeric(),
      body("veg", "Veg Is Required").isBoolean(),
      body("status", "Status Is Required").isBoolean(),
      body("itemImages", "Item Image Is Required").custom((cover, { req }) => {
        if (req.file) {
          return true;
        } else {
          throw "File Not Uploaded";
        }
      }),
    ];
  }
  static getMenuItems() {
    return [
      param("restaurantId", "Restaurant Id Is Required")
        .isString()
        .custom((restaurant_id, { req }) => {
          return Restaurant.findById(restaurant_id)
            .then((restaurant) => {
              if (restaurant) {
                req.restaurant = restaurant;
                return true;
              } else {
                throw "Restaurant Doesn\t Exist";
              }
            })
            .catch((e) => {
              throw new Error(e);
            });
        }),
    ];
  }
}
