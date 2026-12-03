import { body, query, validationResult } from "express-validator";
import User from "../models/User";

export class restaurantValidators {
  static addRestaurant() {
    return [
      body("name", " Owner Name Is Required").isString(),
      body("email", "Email is required")
        .isEmail()
        .custom((email, { req }) => {
          return User.findOne({
            email: email,
            // type : "user"
          })
            .then((user) => {
              if (user) {
                throw "User does not exits";
              } else {
                return true;
              }
            })
            .catch((e) => {
              throw new Error(e);
            });
        }),
      body("short_name", "Restaurant Short Name Is Required").isString(),
      body("res_name", "Restaurant Name Is Required").isString(),
      body("mobile", "A valid phone number is required")
        .isMobilePhone("any")
        .isString(),
      body("password", "Password is required")
        .isAlphanumeric()
        .isLength({ min: 8, max: 12 })
        .withMessage("Password must be 8-12 characters"),
      body("restaurnatImages", "Cover Image Is Required").custom(
        (cover, { req }) => {
          if (req.file) {
            return true;
          } else {
            throw "File Not Uploaded";
          }
        },
      ),
      body("openTime", "Opening Time Is Required").isString(),
      body("closeTime", "Closing Time Is Required").isString(),
      body("price", "Price Is Required").isString(),
      body("delivery_time", "Delivery Time Is Required").isString(),
      body("status", "Status Is Required").isString(),
      body("address", "Address Is Required").isString(),
      body("location", "Location Is Required").isString(),
      body("cuisines", "Cuisines Is Required")
        .isString()
        .custom((value) => {
          const parsed = JSON.parse(value);
          if (!Array.isArray(parsed) || parsed.length === 0) {
            throw new Error("Cuisines must be a non Empty Array");
          }
          return true;
        }),
      body("city_id", "City Is Required").isString(),
    ];
  }

  static getNearbyRestaurants() {
    return [
      query("lat", "Latitude Is Required").isNumeric(),
      query("lng", "Longitude Is Required").isNumeric(),
      query("radius", "Radius Is Required").isNumeric(),
    ];
  }
  static searchNearbyRestaurants() {
    return [
      query("name", "Search Field Is Required").isString(),
      query("lat", "Latitude Is Required").isNumeric(),
      query("lng", "Longitude Is Required").isNumeric(),
      query("radius", "Radius Is Required").isNumeric(),
    ];
  }
}
