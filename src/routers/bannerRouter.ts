import { Router } from "express";
import { globalMiddlewares } from "../middlewares/globalMiddleWares";
import { bannerValidators } from "../validators/bannerValidators";
import { bannerController } from "../controllers/bannerController";
import { utils } from "../utils/utils";

class bannerRouter {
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
          "/banners",
          globalMiddlewares.auth,
          bannerController.getBanners,
        );
  }

  postRoutes() {
    this.router.post("/create", globalMiddlewares.auth, globalMiddlewares.adminRole, new utils().Multer.single('bannerImages'), bannerValidators.addBanner(), globalMiddlewares.checkError, bannerController.addBanner)
  }

  patchRoutes() {}
  putRoutes() {}
  deleteRoutes() {}
}

export default new bannerRouter().router;
