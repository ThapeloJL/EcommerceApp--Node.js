import { body, query, validationResult } from "express-validator";
import User from "../models/User";

export class addressValidators {

  static addAddress() {
    return [
      body("title", "Title Is Required").isString(),
      body("landmark", "Landmark Is Required").isString(),
      body("address", "Address Is Required").isString(),
      body("house", "House Number is  Is Required").isString(),
      body("lat", "Latitude Is Required").isNumeric(),
      body("lng", "Longitude Is Required").isNumeric(),
    ];
   
  }
  static editAddress() {
    return [
      body("title", "Title Is Required").isString(),
      body("landmark", "Landmark Is Required").isString(),
      body("address", "Address Is Required").isString(),
      body("house", "House Number is  Is Required").isString(),
      body("lat", "Latitude Is Required").isNumeric(),
      body("lng", "Longitude Is Required").isNumeric(),
    ];
   
  }
  static checkAddress(){
     return [
      query("lat", "Latitude Is Required").isNumeric(),
      query("lng", "Longitude Is Required").isNumeric(),
    ];
  }
  static getLimitedAddresses(){
    return [
      query("limit", "Address Limit Is Required").isNumeric(),
    ];
  }

}

