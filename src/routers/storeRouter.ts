import { Router } from "express";
import { globalMiddlewares } from "../middlewares/globalMiddleWares";
import { utils } from "../utils/utils";
import { storeController } from "../controllers/storeController";
import { storeValidators } from "../validators/storeValidators";


class cityRouter {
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
      "/getstores",
      globalMiddlewares.auth,
      globalMiddlewares.adminRole,
      storeController.getStores,
    );
    
    this.router.get(
      "/searchstores",
      globalMiddlewares.auth,
      globalMiddlewares.adminRole,
      storeValidators.searchstores(),
      globalMiddlewares.checkError,
      storeController.searchstores,
    );
    this.router.get(
      "/getAllStores",
      globalMiddlewares.auth,
      globalMiddlewares.adminRole,
      globalMiddlewares.checkError,
      storeController.getStores,
    );
  }

  postRoutes() {
    this.router.post(
      "/create",
      globalMiddlewares.auth,
      globalMiddlewares.adminRole,
      new utils().Multer.single("storeImages"),
      storeValidators.addstore(),
      globalMiddlewares.checkError,
      storeController.addStores,
    );
  }

  patchRoutes() {}
  putRoutes() {}
  deleteRoutes() {}
}

export default new cityRouter().router;
