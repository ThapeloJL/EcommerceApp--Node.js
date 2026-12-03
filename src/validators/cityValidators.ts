import { body, query, validationResult } from "express-validator";

export class cityValidators {
  static addCity() {
    return [
      body("name", "City Name Is Required").isString(),
      body("lat", "Latitude Is Required").isNumeric(),
      body("lng", "Longitude Is Required").isNumeric(),
      body("status", "Status Is Required").isString()
    ];
  }
}