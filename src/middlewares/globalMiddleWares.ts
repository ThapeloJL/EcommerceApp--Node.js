import { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";
import { HttpError } from "../errors/HttpError";
import { JwT } from "../utils/Jwt";

export class globalMiddlewares {
  static checkError(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return next(new HttpError(400, errors.array()[0].msg));
    } else {
      next();
    }
  }
  static async auth(req: Request, res: Response, next: NextFunction) {
    const header_auth = req.headers.authorization;
    if (!header_auth?.startsWith("Bearer ")) {
      return next(new HttpError(401, "Authorization failed"));
    }

    const token = header_auth.slice(7);
    if (!token) {
      return next(new HttpError(401, "Authorization failed"));
    }

    try {
      const decoded = await JwT.jwtVerify(token);
      (req as any).user = {
        user_id: decoded.aud, // change to decoded.sub if you switch to subject
        email: decoded.email,
        type: decoded.type,
      };
      next();
    } catch (e) {
      next(new HttpError(401, "Invalid or expired token"));
    }
  }

  static adminRole(req: Request, res: Response, next: NextFunction) {
    const user = (req as any).user;
    if (user?.type !== "admin") {
      return next(new HttpError(403, "You Are An Unauthorised User."));
    }
    next();
  }
  static adminStoreRole(req: Request, res: Response, next: NextFunction) {
    const user = (req as any).user;
    if (user?.type == "admin" || user?.type == "store") {
      next()
     
    }else{
        next(new HttpError(403, "You Are An Unauthorised User."));
    }
   
  }

  static async decodeRefreshToken(req: Request, res: Response, next: NextFunction) {
    const refreshToken = req.body?.refreshToken;
    if (typeof refreshToken !== "string" || !refreshToken.trim()) {
      return next(new HttpError(403, "Access Is Forbidden & User Doesn\t Exist"));
    }

    try {
      const decoded = await JwT.jwtVerifyRefreshToken(refreshToken);
      (req as any).user = decoded;
      return next();
    } catch {
      return next(new HttpError(403, "Your Session Is Expired! Please Login Again..."));
    }
  }
}
