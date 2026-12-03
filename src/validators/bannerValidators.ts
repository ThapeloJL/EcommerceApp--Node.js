import { body, query, validationResult } from "express-validator";

export class bannerValidators {
  static addBanner() {
    return [
      body("bannerImages", "Banner Image Is Required")
        .custom((banner, { req }) => {
            if(req.file){
                return true;
            }else{
                throw ("File Not Uploaded")
            }
        }),
    ];
  }
}
