import { Router } from "express";
import { globalMiddlewares } from "../middlewares/globalMiddleWares";
import { categoryController } from "../controllers/categoryController";
import { categoryValidators } from "../validators/categoryValidators";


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
          "/getCategories/:restaurantId",
          globalMiddlewares.auth,
          categoryController.getCategoriesByRestaurant,
          
        );
  }

  postRoutes() {
    
  }

  patchRoutes() {}
  putRoutes() {}
  deleteRoutes() {}
}

export default new categoryRouter().router;