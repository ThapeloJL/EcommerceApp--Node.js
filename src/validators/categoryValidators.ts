import { body, query, validationResult } from "express-validator";
export class categoryValidators {
//   static getCategories() {
//     return [
      
//     ];
//   }
static addCategory() {
    return [
      body("name", "Name Is Required").isString(),
      body("status", "Status Is Required").isBoolean(),
    //   body("categoryImages", "Cover Image Is Required").custom(
    //           (cover, { req }) => {
    //             if (req.file) {
    //               return true;
    //             } else {
    //               throw "File Not Uploaded";
    //             }
    //           },
    //         ),
    ];
  }
}
