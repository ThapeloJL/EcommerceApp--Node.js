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
    this.router.get("/fetchByCategory", globalMiddlewares.auth,itemValidators.getProductsByCategory(),globalMiddlewares.checkError,itemController.getProducts);
  }

  postRoutes() {
    this.router.post(
      "/create",
      globalMiddlewares.auth,
      globalMiddlewares.adminStoreRole,
      new utils().Multer.array("productImages" , 10),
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
