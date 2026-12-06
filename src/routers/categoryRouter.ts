import { Router } from "express";
import { globalMiddlewares } from "../middlewares/globalMiddleWares";
import { categoryController } from "../controllers/categoryController";
import { categoryValidators } from "../validators/categoryValidators";
import { utils } from "../utils/utils";


class categoryRouter {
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
          "/getCategories",
          globalMiddlewares.auth,
          categoryController.getCategories,
          
        );
  }

  postRoutes() {
    this.router.post("/create",globalMiddlewares.auth , globalMiddlewares.adminRole, new utils().Multer.single("categoryImages"),categoryValidators.addCategory(), globalMiddlewares.checkError, categoryController.addCategory)
  }

  patchRoutes() {}
  putRoutes() {}
  deleteRoutes() {}
}

export default new categoryRouter().router;