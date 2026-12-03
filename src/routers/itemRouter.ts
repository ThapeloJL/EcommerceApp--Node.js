import { Router } from "express";
import { globalMiddlewares } from "../middlewares/globalMiddleWares";
import { utils } from "../utils/utils";
import { itemController } from "../controllers/itemController";
import { itemValidators } from "../validators/itemValidators";

class itemRouter {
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
    this.router.get("/menuItems/:restaurantId", globalMiddlewares.auth,itemValidators.getMenuItems(),globalMiddlewares.checkError,itemController.getMenu);
  }

  postRoutes() {
    this.router.post(
      "/addItem",
      globalMiddlewares.auth,
      globalMiddlewares.adminRole,
      new utils().Multer.single("itemImages"),
      itemValidators.addItem(),
      globalMiddlewares.checkError,
      itemController.addItems,
      
    );
  }

  patchRoutes() {}
  putRoutes() {}
  deleteRoutes() {}
}

export default new itemRouter().router;
