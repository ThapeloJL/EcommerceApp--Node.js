import { body, query, validationResult } from "express-validator";
import User from "../models/User";

export class storeValidators {
  static addstore() {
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
      body("short_name", "Store Short Name Is Required").isString(),
      body("store_name", "store Name Is Required").isString(),
      body("mobile", "A valid phone number is required")
        .isMobilePhone("any")
        .isString().custom((mobile, { req }) => {
          return User.findOne({
            mobile: mobile,
            type : "store"    
          })
            .then((user) => {
              if (user) {
                throw "User Already Exits";
              } else {
                return true;
              }
            })
            .catch((e) => {
              throw new Error(e);
            });
        }),
      body("password", "Password is required")
        .isAlphanumeric()
        .isLength({ min: 8, max: 12 })
        .withMessage("Password must be 8-12 characters"),
      // body("storeImages", "Cover Image Is Required").custom(
      //   (cover, { req }) => {
      //     if (req.file) {
      //       return true;
      //     } else {
      //       throw "File Not Uploaded";
      //     }
      //   },
      // ),
      body("status", "Status Is Required").isString(),
      body("address", "Address Is Required").isString(),
      body("location", "Location Is Required").isString(),
      body("city_id", "City Is Required").isString(),
    ];
  }

  
  static searchstores() {
    return [
      query("name", "Search Field Is Required").isString(),

    ];
  }

}
