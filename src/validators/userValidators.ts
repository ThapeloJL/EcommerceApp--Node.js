import { body, query } from "express-validator";
import User from "../models/User";
import { HttpError } from "../errors/HttpError";
import { profile } from "node:console";

export class userValidators {
  static registerUserViaPhone() {
    return [
      query("mobile", "Mobile Number Is required")
        .isString()
        .custom((mobile, { req }) => {
          return User.findOne({
            mobile: mobile,
            type : "user"
          })
            .then((user) => {
              if (user) {
                req.user = user;
                // req.register = true;
                // throw "User Already Exists";
              } else {
                return true;
              }
            })
            .catch((e) => {
              throw new Error(e);
            });
        }),
     
    ];
  }
  static otpLogin() {
    return [
      query("mobile", "Mobile Number Is required")
        .isString(),
      query("otp", "OTP Is Required").isNumeric()
     
    ];
  }
  static signup() {
    return [
      body("name", "Name is required").isString(),
      body("email", "Email is required")
        .isEmail()
        .custom((email, { req }) => {
          return User.findOne({
            email: email,
            // type : "user"
          })
            .then((user) => {
              if (user) {
                throw "User Already Exists";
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
      body("mobile", "A valid phone number is required")
        .isMobilePhone("any")
        .isString(),
    ];
  }
  static verifyUserEmailToken() {
    return [
      body(
        "verification_token",
        "Email verification token is required",
      ).isNumeric(),
    ];
  }
  static verifyCustomerProfile() {
    return [
      body("name", "Name Is Required").isString(),
      body("email", "Email is required")
        .isEmail()
        .custom(async (email: any, { req }) => {
          if (req.user.email == email) {
            throw new HttpError(500, "Please Enter New Email For User Profile");
          }
          return User.findOne({
            email: email,
            type: "user"
          })
            .then((user) => {
              if (user) {
                throw new HttpError(
                  401,
                  "A User Entered Email Already,Exist Please Provide A Unique Email Id",
                );
              } else {
                return true;
              }
            })
            .catch((e) => {
              throw new Error(e);
            });
        }),
      // body("password", "password is required").isAlphanumeric(),
    ];
  }

  static login() {
    return [
      query("email", "Email is required")
        .isEmail()
        .custom((email, { req }) => {
          return User.findOne({
            email: email,
            // type : "user"
          })
            .then((user) => {
              if (user) {
                //check role
                const userType = String(user.type);
                if (userType === "user" || userType === "admin" || userType === "store") {
                  req.user = user;
                  return true;
                } else {
                  throw "You Are Not An Authorized User";
                }
              } else {
                throw "No User Is  Registered With Such Email";
              }
            })
            .catch((e) => {
              throw new Error(e);
            });
        }),
      query("password", "Password is required").isAlphanumeric(),
    ];
  }
  static checkResetPasswordEmail() {
    return [
      query("email", "Email is required")
        .isEmail()
        .custom((email, { req }) => {
          return User.findOne({
            email: email,
          })
            .then((user) => {
              if (user) {
                return true;
              } else {
                throw "No User Is Registered With Such Email";
              }
            })
            .catch((e) => {
              throw new Error(e);
            });
        }),
    ];
  }

  static verifyResetPasswordToken() {
    return [
      query("email", "Email is required").isEmail(),
      query("reset_password_token", "Reset password token is required")
        .isNumeric()
        .custom((reset_password_token, { req }) => {
          return User.findOne({
            email: (req as any).query.email,
            reset_password_token: reset_password_token,
            reset_password_token_time: { $gt: Date.now() },
          })
            .then((user) => {
              if (user) {
                return true;
              } else {
                throw new HttpError(
                  401,
                  "Reset Password Token Doesn\t Exist. Please Regenerate A New Token",
                );
              }
            })
            .catch((e) => {
              throw new Error(e);
            });
        }),
    ];
  }

  static resetPassword() {
    return [
      body("email", "Email is required")
        .isEmail()
        .custom(async (email: any, { req }) => {
          return User.findOne({
            email: email,
          })
            .then((user) => {
              if (user) {
                req.user = user;
                return true;
              } else {
                throw new HttpError(401, "No User Registered With This Email.");
              }
            })
            .catch((e) => {
              throw new Error(e);
            });
        }),
      body("new_password", "New password is required").isAlphanumeric(),
      body("reset_password_token", "Reset password token is required")
        .isNumeric()
        .custom((reset_password_token, { req }) => {
          if (req.user.reset_password_token == reset_password_token) {
            return true;
          } else {
            throw new HttpError(
              401,
              "Reset Password Token Is Invalid.Please Try Again",
            );
          }
        }),
    ];
  }

  // validator
  static updatePhoneNumber() {
    return [
      body("mobile", "A valid phone number is required")
        .isString()
        .isMobilePhone("any"),
    ];
  }

  static verifyUserProfile() {
    return [
      body("mobile", "Mobile Number Is Required").isString(),
      body("email", "Email is required")
        .isEmail()
        .custom(async (email: any, { req }) => {
          if (req.user.email == email) {
            throw new HttpError(500, "Please Enter New Email For User Profile");
          }
          return User.findOne({
            email: email,
          })
            .then((user) => {
              if (user) {
                throw new HttpError(
                  401,
                  "A User Entered Email Already,Exist Please Provide A Unique Email Id",
                );
              } else {
                return true;
              }
            })
            .catch((e) => {
              throw new Error(e);
            });
        }),
      body("password", "password is required").isAlphanumeric(),
    ];
  }

  static checkRefreshToken() {
    return [
      body("refreshToken", "Refresh Token Is Required")
        .isString()
        .custom((refreshToken, { req }) => {
          if (refreshToken) {
            return true;
          } else {
            throw new HttpError(403, "Access Is Forbidden");
          }
        }),
    ];
  }
  // static logout(){
  //   return [
  //     body("refreshToken" , "Refresh Token Is Required").isString().custom((refreshToken ,{req})=>{
  //       if(refreshToken){
  //         return true;
  //       }else{
  //         throw new HttpError(403 , "Access Is Forbidden")
  //       }
  //     } )
  //   ]
  // }

  static userProfilePic() {
    return [
      body("profileImages", "Profile Images Is Required").custom(
        (profileImage, { req }) => {
          if (req.file) {
            return true;
          } else {
            throw "Profile Pic Is Not Uploaded";
          }
        },
      ),
    ];
  }
}
