import bcrypt from "bcrypt";
import { Request, Response, NextFunction } from "express";
import { HttpError } from "../errors/HttpError";
import multer from "multer";

const storageOptions = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./src/uploads/" + file.fieldname);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + file.originalname); //image/png/jpeg
  },
});
const fileFilter = (req : any, file : any, cb : any) => {
  if (file.mimetype === "image/jpeg" || file.mimetype === "image/jpeg") {
    cb(null, true);
  } else {
    cb(null, false); 
  }
};

export class utils {
  public max_token_time = 5 * 60 * 1000;
  public Multer = multer({ storage: storageOptions , fileFilter : fileFilter});

  static generateVerificationToken(digit: number = 6) {
    const digits = "0123456789";
    let otp = "";
    for (let i = 0; i < digit; i++) {
      otp = otp + Math.floor(Math.random() * 10);
    }
    // return parseInt(otp)
    return otp;
  }

  static encryptPassword(password: any): Promise<string> {
    return new Promise((resolve, reject) => {
      bcrypt.hash(password, 10, (err, hash) => {
        // Store hash in your password DB.
        if (err) {
          reject(err);
        } else {
          resolve(hash);
        }
      });
    });
  }

  static comparePassword(data: {
    password: string;
    encrypt_password: string;
  }): Promise<any> {
    return new Promise((resolve, reject) => {
      bcrypt.compare(data.password, data.encrypt_password, (err, same) => {
        // Store hash in your password DB.
        if (err) {
          reject(err);
        } else if (!same) {
          reject(new HttpError(400, "User & Password Doesn\t Match"));
        } else {
          resolve(true);
        }
      });
    });
  }
  // currentDate(){
  //   return new Date().toLocaleString("en-US",{
  //     timeZone : "Africa/Johannesburg"
  //   })
  // }
}
