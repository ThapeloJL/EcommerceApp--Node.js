import { HttpError } from "../errors/HttpError";
import { getEnvironmentVariables } from "../environments/environment";
import Jwt, { SignOptions } from "jsonwebtoken";
import "dotenv/config";
import * as Crypto from "crypto";
import { Redis } from "./Redis";

export class JwT {
  static jwtSign(
    payload: object = {},
    userId: string,
    expiresIn: string = "2d",
  ): string {
    // JwT.gen_secret_key();
    return Jwt.sign(payload, getEnvironmentVariables().jwt_secret_key, {
      expiresIn: expiresIn as SignOptions["expiresIn"],
      issuer: process.env.GMAIL_USER,
      audience: userId.toString(),
    });
  }

  static jwtVerify(token: string): Promise<any> {
    return new Promise((resolve, reject) => {
      Jwt.verify(
        token,
        getEnvironmentVariables().jwt_secret_key,
        (err: any, decoded: any) => {
          if (err) reject(err);
          else if (!decoded)
            reject(new HttpError(400, "User is not authorised"));
          else resolve(decoded);
        },
      );
    });
  }
  static async jwtSignRefreshToken(
    payload: object = {},
    userId: string,
    expiresIn: string = "1y",
    redis_ex : number = 365 * 24 * 60 
  ): Promise<any> {
    try {
      const refreshToken = Jwt.sign(
        payload,
        getEnvironmentVariables().jwt_refresh_secret_key,
        {
          expiresIn: expiresIn as SignOptions["expiresIn"],
          issuer: process.env.GMAIL_USER,
          audience: userId.toString(),
        },
      );

      //set refreshToken in Redis with key userId
      await Redis.setValue(userId.toString(), refreshToken ,redis_ex);
      return refreshToken;
    } catch (e) {
      throw e;
    }
  }

  static jwtVerifyRefreshToken(refreshToken: string): Promise<any> {
    return new Promise((resolve, reject) => {
      Jwt.verify(
        refreshToken,
        getEnvironmentVariables().jwt_refresh_secret_key,
        (err: any, decoded: any) => {
          if (err) reject(err);
          else if (!decoded)
            reject(new HttpError(400, "User is not authorised"));
          else {
            //get token to match
            Redis.getValue(decoded.aud)
              .then((value) => {
                if (value === refreshToken) resolve(decoded);
                else reject(new HttpError(400, "Your Session is Expired! Please Login Again..."));
              })
              .catch((e) => {
                reject(e);
              });
          }
        },
      );
    });
  }

  private static gen_secret_key() {
    const DEV_access_token_secret_key = Crypto.randomBytes(32).toString("hex");
    const DEV_refresh_token_secret_key = Crypto.randomBytes(32).toString("hex");

    const PROD_access_token_secret_key = Crypto.randomBytes(32).toString("hex");
    const PROD_refresh_token_secret_key =
      Crypto.randomBytes(32).toString("hex");

    console.table({
      DEV_access_token_secret_key,
      DEV_refresh_token_secret_key,
      PROD_access_token_secret_key,
      PROD_refresh_token_secret_key,
    });
  }
}
