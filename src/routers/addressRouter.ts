import { Router } from "express";
import { globalMiddlewares } from "../middlewares/globalMiddleWares";

import { utils } from "../utils/utils";
import { addressController } from "../controllers/addressController";
import { addressValidators } from "../validators/addressValidators";

class addressRouter {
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
          "/userAddresses",
          globalMiddlewares.auth,
          globalMiddlewares.checkError,
          addressController.getAddress,
        );
        // this.router.get(
        //   "/:id",
        //   globalMiddlewares.auth,
        //   addressController.getAddressById,
        // );
        this.router.get(
          "/checkAddress",
          globalMiddlewares.auth,
          addressValidators.checkAddress(),
          globalMiddlewares.checkError,
          addressController.checkAddress,
        );
        this.router.get(
          "/getLimitedAddresses",
          globalMiddlewares.auth,
          addressValidators.getLimitedAddresses(),
          globalMiddlewares.checkError,
          addressController.getLimitedAddresses,
        );
  }

  postRoutes() {
    this.router.post("/create", globalMiddlewares.auth,  addressValidators.addAddress(), globalMiddlewares.checkError, addressController.addAddress)
  }

  patchRoutes() {
   //this.router.patch("/edit/:id", globalMiddlewares.auth,  addressValidators.editAddress(), globalMiddlewares.checkError, addressController.editAddress)
  }
  putRoutes() {
       this.router.put("/edit/:id", globalMiddlewares.auth,  addressValidators.editAddress(), globalMiddlewares.checkError, addressController.editAddress)
  }
  deleteRoutes() {
    this.router.delete(
          "/delete/:id",
          globalMiddlewares.auth,
          addressController.deleteAddress,
        );
  }
}

export default new addressRouter().router;