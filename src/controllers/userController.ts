import { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";
import User from "../models/User";
import { HttpError } from "../errors/HttpError";
import { utils } from "../utils/utils";
import { NodeMailer } from "../utils/NodeMailer";
import Jwt from "jsonwebtoken";
import { getEnvironmentVariables } from "../environments/environment";
import { JwT } from "../utils/Jwt";
import { decode } from "punycode";
import { Redis } from "../utils/Redis";
import { Token } from "mailersend";

export class userController {
  static async registerUserViaPhone(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    const user_id  = (req as any).user;
    const mobile = (req as any).query.mobile;
    // const check_register = (req as any).register || null;
    // const registered_user = (req as any).user;
    let user = (req as any).user;
    const verification_token = utils.generateVerificationToken();
    try {
      if (!user) {
        const data = {
          mobile,
          type: "user",
          status: "active",
          verification_token,
          verification_token_time: Date.now() + new utils().max_token_time,
          
        }
        const user = await new User(data).save();
        if (!user) {
          throw new Error("User Not Registered. Please Try Again");
        }
      }else{
        const user = await User.findOneAndUpdate(
          user_id,
        {
          verification_token: verification_token,
         verification_token_time: new Date(Date.now() + new utils().max_token_time),
          updated_at : new Date(),
        },
        {
          returnDocument: "after",
          projection: {
            verification_token: 0,
            verification_token_time: 0,
            password: 0,
            reset_password_token: 0,
            reset_password_token_time: 0,
            __v: 0,
            // _id: 0,
          },
        },
      );

      }
      const user_data = {
        email: user.email || null,
        account_verified: user.account_verified,
        mobile: user.mobile,
        name: user.name,
        type: user.type,
        status: user.status,
        photo: user.photo || null,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      };
      const payload = {
        mobile: user.mobile,
        type: user.type,
      };
      //filter user data to pass in Frontend
      const access_token = JwT.jwtSign(payload, String(user._id));
      const refresh_token = await JwT.jwtSignRefreshToken(
        payload,
        String(user._id),
      );
      res.json({
        success : true,
        user : user_data,

      });
      //send otp to registered number
      
    } catch (e) {
      next(e);
    }
  }

  static async otpLogin(req : Request , res : Response , next : NextFunction ){
    const mobile = req.query.mobile;
    const otp = req.query.otp;
    try{
      const user = await User.findOneAndUpdate(
        {
          mobile,
          verification_token : otp,
          verification_token_time: { $gt: new Date() }
        },
        {account_verified : true},
        {
          returnDocument: "after",
          projection: {
            verification_token: 0,
            verification_token_time: 0,
            password: 0,
            reset_password_token: 0,
            reset_password_token_time: 0,
            __v: 0,
          },
        }
        
      )
      if(!user){
        throw new Error("Wrong Otp or Otp Is Expired!Please Try Again...")
      }
      // const user_data = {
      //   email: user.email || null,
      //   account_verified: user.account_verified,
      //   mobile: user.mobile,
      //   name: user.name,
      //   type: user.type,
      //   status: user.status,
      //   photo: user.photo || null,
      //   createdAt: user.createdAt,
      //   updatedAt: user.updatedAt,
      // };
      const payload = {
        mobile: user.mobile,
        type: user.type,
      };
      const access_token = JwT.jwtSign(payload, String(user._id));
      const refresh_token = await JwT.jwtSignRefreshToken(
        payload,
        String(user._id),
      );
      res.json({
        token : access_token,
        refreshToken : refresh_token,
        user : user
      })
    }catch(e){
      next(e)
    }
  }

  static async signup(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    // console.log(utils.generateVerificationToken()) random number generator console.log

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return next(new HttpError(400, errors.array()[0].msg));
    }

    const name = req.body.name;
    const email = req.body.email;
    const password = req.body.password;
    const mobile = req.body.mobile;
    const type = req.body.type;
    const status = req.body.status;

    try {
      const hash = await utils.encryptPassword(password);
      const verification_token = utils.generateVerificationToken(6);

      const user = new User({
        name,
        email,
        verification_token,
        verification_token_time: Date.now() + new utils().max_token_time,
        mobile,
        password: hash,
        type,
        status,
      });
      await user.save();
      const user_data = {
        email: user.email,
        account_verified: user.account_verified,
        mobile: user.mobile,
        name: user.name,
        type: user.type,
        status: user.status,
        photo: user.photo || null,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      };
      const payload = {
        // user_id: user._id,
        // aud : user._id,
        email: user.email,
        type: user.type,
      };
      //filter user data to pass in Frontend
      const access_token = JwT.jwtSign(payload, String(user._id));
      const refresh_token = await JwT.jwtSignRefreshToken(
        payload,
        String(user._id),
      );
      try {
        await NodeMailer.sendMail({
          to: [email],
          subject: `Your otp`,
          html: `<h1> Your otp is ${verification_token}</h1>`,
        });
      } catch (mailError) {
        console.error(
          "Signup succeeded, but verification email failed",
          mailError,
        );
      }

      res.status(201).json({
        token: access_token,
        refreshToken: refresh_token,
        user: user_data,
      });
    } catch (error) {
      console.log("error", error);
      next(error);
    }
  }

  static async verifyUserEmailToken(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    const verification_token = req.body.verification_token;
    const email = (req as any).user.email;
    try {
      const user = await User.findOneAndUpdate(
        {
          email: email,
          verification_token: verification_token,
          verification_token_time: { $gt: Date.now() },
        },
        {
          account_verified: true,
          updatedAt: new Date(),
        },
        {
          returnDocument: "after",
          projection: {
            verification_token: 0,
            verification_token_time: 0,
            password: 0,
            reset_password_token: 0,
            reset_password_token_time: 0,
            __v: 0,
            _id: 0,
          },
        },
      );

      if (user) {
        //update & send req
        res.send(user);
      } else {
        throw new Error(
          "Wrong OTP or Email Verification Token is Expired.Please try again...",
        );
      }
    } catch (e) {
      next(e);
    }
  }

  static async verifyUserForResendEmail(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    const email = (req as any).user.email;
    const verification_token = utils.generateVerificationToken(6);
    try {
      const user: any = await User.findOneAndUpdate(
        { email: email },
        {
          updatedAt: new Date(),
          verification_token: verification_token,
          verification_token_time: Date.now() + new utils().max_token_time,
        },
        { returnDocument: "after" },
      );

      if (user) {
        await NodeMailer.sendMail({
          to: [user.email],
          subject: `Resend Email Verification`,
          html: `<h1> Your otp is ${verification_token}</h1>`,
        });
        res.json({ success: true });
      } else {
        throw new HttpError(500, "User Does not Exist");
      }
    } catch (e) {
      next(e);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    const user = (req as any).user;
    const email = req.query.email;
    const password = req.query.password;
    if (typeof password !== "string") {
      return new HttpError(400, "Password is required");
    }
    const encrypt_password = (req as any).user.password;
    const data = {
      password,
      encrypt_password,
    };
    try {
      await utils.comparePassword(data);
      const payload = {
        // user_id: user._id,
        // aud : user._id,
        email: user.email,
        type: user.type,
      };
      const access_token = JwT.jwtSign(payload, user._id);
      const refresh_token = await JwT.jwtSignRefreshToken(payload, user._id);

      const user_data = {
        email: user.email,
        account_verified: user.account_verified,
        mobile: user.mobile,
        name: user.name,
        type: user.type,
        photo: user.photo || null,
        status: user.status,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      };

      res.status(201).json({
        user: user_data,
        access_token: access_token,
        refreshToken: refresh_token,
      });
    } catch (e) {
      next(e);
    }
    // res.send((req as any).user)
  }

  static async sendResetPasswordOtp(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    const email = (req as any).query.email;
    const reset_password_token = utils.generateVerificationToken(6);
    try {
      const user: any = await User.findOneAndUpdate(
        { email: email },
        {
          updatedAt: new Date(),
          reset_password_token: reset_password_token,
          reset_password_token_time: Date.now() + new utils().max_token_time,
        },
        { returnDocument: "after" },
      );

      if (user) {
        res.json({ success: true });
        await NodeMailer.sendMail({
          to: [user.email],
          subject: `Reset Password Email Verification OTP `,
          html: `<h1> Your otp is ${reset_password_token}</h1>`,
        });
      } else {
        throw new HttpError(500, "User Does not Exist");
      }
    } catch (e) {
      next(e);
    }
  }
  static async verifyResetPasswordToken(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    try {
      res.json({ success: true });
    } catch (error) {
      next(error);
    }
  }

  static async resetPassword(req: Request, res: Response, next: NextFunction) {
    const user = (req as any).user;
    const { new_password, reset_password_token } = req.body;
    try {
      const encrypt_password = await utils.encryptPassword(new_password);
      const updatedUser: any = await User.findByIdAndUpdate(
        //{id : user._id}
        user._id,
        {
          updatedAt: new Date(),
          password: encrypt_password,
        },
        {
          returnDocument: "after",
          projection: {
            verification_token: 0,
            verification_token_time: 0,
            password: 0,
            reset_password_token: 0,
            reset_password_token_time: 0,
            __v: 0,
            _id: 0,
          },
        },
      );

      if (updatedUser) {
        res.send(updatedUser);
      } else {
        throw new HttpError(500, "User Does not Exist");
      }
    } catch (e) {
      next(e);
    }
  }

  static async profile(req: Request, res: Response, next: NextFunction) {
    try {
      const { user_id } = (req as any).user;

      const profile = await User.findById(user_id);
      if (profile) {
        const user_data = {
          email: profile.email,
          account_verified: profile.account_verified,
          mobile: profile.mobile,
          name: profile.name,
          type: profile.type,
          photo: profile.photo || null,
          status: profile.status,
          createdAt: profile.createdAt,
          updatedAt: profile.updatedAt,
        };
        res.send(user_data);
      } else {
        throw new HttpError(500, "User Does not Exist");
      }
    } catch (e) {
      next(e);
    }
  }

  // controller
  static async updatePhoneNumber(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { user_id } = (req as any).user;
      const { mobile } = req.body;

      const updatedUser = await User.findByIdAndUpdate(
        user_id,
        { $set: { mobile, updatedAt: new Date() } },
        {
          returnDocument: "after",
          projection: {
            verification_token: 0,
            verification_token_time: 0,
            password: 0,
            reset_password_token: 0,
            reset_password_token_time: 0,
            __v: 0,
            _id: 0,
          },
        },
      );
      if (!updatedUser) throw new HttpError(404, "User not found");

      res.send(updatedUser);
      res.json(updatedUser);
    } catch (e) {
      next(e);
    }
  }
  static async updateUserProfile(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    const { user_id } = (req as any).user;
    const mobile = req.body.mobile;
    const new_email = req.body.email;
    const password = req.body.password;
    const verification_token = utils.generateVerificationToken(6);
    try {
      const userData = await User.findById(user_id);
      if (!userData) throw new HttpError(404, "User Not Found");
      await utils.comparePassword({
        password,
        encrypt_password: String(userData.password),
      });

      const updatedUser = await User.findByIdAndUpdate(
        user_id,
        {
          mobile: mobile,
          email: new_email,
          account_verified: false,
          verification_token,
          verification_token_time: Date.now() + new utils().max_token_time,
        },
        {
          returnDocument: "after",
          projection: {
            verification_token: 0,
            verification_token_time: 0,
            password: 0,
            reset_password_token: 0,
            reset_password_token_time: 0,
            __v: 0,
            _id: 0,
          },
        },
      );
      const payload = {
        user_id: userData._id,
        email: new_email,
        type: userData.type,
      };
      const access_token = JwT.jwtSign(payload, String(userData._id));
      const refresh_token = await JwT.jwtSignRefreshToken(
        payload,
        String(userData._id),
      );
      res.json({
        token: access_token,
        refreshToken: refresh_token,
        user: userData,
      });

      // send email to user for updated email verification
      await NodeMailer.sendMail({
        to: [new_email],
        subject: `Email Verification`,
        html: `<h1> Your otp is ${verification_token}</h1>`,
      });
      res.send(userData);
    } catch (e) {
      next(e);
    }
  }
  static async updateCustomerProfile(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    const { user_id } = (req as any).user;
    //const mobile = req.body.mobile;
    const email = req.body.email;
    const name = req.body.name
    //const password = req.body.password;
    // const verification_token = utils.generateVerificationToken(6);
    try {
      const userData = await User.findById(user_id);
      if (!userData) throw new HttpError(404, "User Not Found");

      const updatedUser = await User.findByIdAndUpdate(
        user_id,
        {
          //mobile: mobile,
          email: email,
          name: name,
          //account_verified: false,
          //verification_token,
         //verification_token_time: Date.now() + new utils().max_token_time,
        },
        {
          returnDocument: "after",
          projection: {
            verification_token: 0,
            verification_token_time: 0,
            password: 0,
            reset_password_token: 0,
            reset_password_token_time: 0,
            __v: 0,
          },
        },
      );
      // const payload = {
      //   user_id: userData._id,
      //   mobile: updatedUser.mobile,
      //   type: userData.type,
      // };
      // const access_token = JwT.jwtSign(payload, String(userData._id));
      // const refresh_token = await JwT.jwtSignRefreshToken(
      //   payload,
      //   String(userData._id),
      // );
      res.json({
        // token: access_token,
        // refreshToken: refresh_token,
        user: updatedUser,
      });

      //Send Otp If Mobile Number Is Changed To User
      // res.send();
    } catch (e) {
      next(e);
    }
  }

  static async getNewToken(req: Request, res: Response, next: NextFunction) {
    //const refreshToken = req.body.refreshToken;
    const decoded_data = (req as any).user;
    try {
      //const decoded_data = await JwT.jwtVerifyRefreshToken(refreshToken);
      if (decoded_data) {
        const payload = {
          // user_id: user._id,
          // aud : User.id,
          email: decoded_data.email,
          type: decoded_data.type,
        };
        const userId = decoded_data.aud;
        const access_token = JwT.jwtSign(payload, userId);
        const refresh_token = await JwT.jwtSignRefreshToken(payload, userId);
        res.status(201).json({
          accessToken: access_token,
          refreshToken: refresh_token,
        });
      } else {
        throw Error("Access Is Forbidden");
      }
    } catch (e) {
      next(e);
    }
  }
  static async logout(req: Request, res: Response, next: NextFunction) {
    //const refreshToken = req.body.refreshToken;
    const decoded_data = (req as any).user;
    try {
      //const decoded_data = await JwT.jwtVerifyRefreshToken(refreshToken);
      if (decoded_data) {
        //del refresh Token from redis database
        await Redis.delKey(decoded_data.aud);
        res.json({ success: true });
      } else {
        throw new HttpError(403, "Access Is Forbidden");
      }
    } catch (e) {
      next(e);
    }
  }

  static async updateUserProfilePic(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    const path = req.file?.path;
    const { user_id } = (req as any).user;
    try {
      const updatedUser = await User.findByIdAndUpdate(
        user_id,
        {
          photo: path,
          updatedAt: new Date(),
        },
        {
          returnDocument: "after",
          projection: {
            verification_token: 0,
            verification_token_time: 0,
            password: 0,
            reset_password_token: 0,
            reset_password_token_time: 0,
          },
        },
      );
      res.json(updatedUser);
    } catch (e) {
      next(e);
    }
  }
}
