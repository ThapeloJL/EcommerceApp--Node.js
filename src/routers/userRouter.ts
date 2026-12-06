import { Router } from "express";
import { userController } from "../controllers/userController";
import { userValidators } from "../validators/userValidators";
import { globalMiddlewares } from "../middlewares/globalMiddleWares";
import { utils } from "../utils/utils";

class userRouter {
  public router: Router;

  constructor() {
    this.router = Router();
    this.getRoutes();
    this.postRoutes();
    this.patchRoutes();
    this.putRoutes();
    this.deleteRoutes();
  }

  getRoutes() {
    this.router.get(
      "/register/phone",
      userValidators.registerUserViaPhone(),
      globalMiddlewares.checkError,
      userController.registerUserViaPhone,
    );
    this.router.get(
      "/otp/login",
      userValidators.otpLogin(),
      globalMiddlewares.checkError,
      userController.otpLogin,
    );
    this.router.get(
      "/send/verification/email",
      globalMiddlewares.auth,
      userController.verifyUserForResendEmail,
    );
    this.router.get(
      "/login",
      userValidators.login(),
      globalMiddlewares.checkError,
      userController.login,
    );
    this.router.get(
      "/send/reset/password/token",
      userValidators.checkResetPasswordEmail(),
      globalMiddlewares.checkError,
      userController.sendResetPasswordOtp,
    );
    this.router.get(
      "/verify/resetPasswordToken",
      userValidators.verifyResetPasswordToken(),
      globalMiddlewares.checkError,
      userController.verifyResetPasswordToken,
    );
    this.router.get(
      "/profile",
      globalMiddlewares.auth,
      userController.profile,
    );
  }

  postRoutes() {
    this.router.post(
      "/signup",
      userValidators.signup(),
      globalMiddlewares.checkError,
      userController.signup,
    );
    this.router.post(
      "/refresh_token",
      userValidators.checkRefreshToken(),
      //globalMiddlewares.checkError,
      globalMiddlewares.decodeRefreshToken,
      userController.getNewToken,
    );
    this.router.post(
      "/logout",
      globalMiddlewares.auth,
      globalMiddlewares.decodeRefreshToken,
      // userValidators.logout(),
      userController.logout,
    );
  }

  patchRoutes() {
    this.router.patch(
      "/reset/password",
      userValidators.resetPassword(),
      globalMiddlewares.checkError,
      userController.resetPassword,
    );
    this.router.patch(
      "/verify/email/token",
      globalMiddlewares.auth,
      userValidators.verifyUserEmailToken(),
      globalMiddlewares.checkError,
      userController.verifyUserEmailToken,
    );
    this.router.patch(
      "/update/phone",
      globalMiddlewares.auth,
      userValidators.updatePhoneNumber(),
      globalMiddlewares.checkError,
      userController.updatePhoneNumber,
    );
    this.router.patch(
      "/update/profile",
      globalMiddlewares.auth,
      userValidators.verifyUserProfile(),
      globalMiddlewares.checkError,
      userController.updateUserProfile,
    );
    this.router.patch(
      "/update/customerProfile",
      globalMiddlewares.auth,
      userValidators.verifyCustomerProfile(),
      globalMiddlewares.checkError,
      userController.updateCustomerProfile,
    );
  }
  putRoutes() {
    this.router.put(
      "/update/profilePic",
      globalMiddlewares.auth,
      new utils().Multer.single("profileImages"),
      userValidators.userProfilePic(),
      globalMiddlewares.checkError,
      userController.updateUserProfilePic,
    );
  }
  deleteRoutes() {}
}

export default new userRouter().router;
