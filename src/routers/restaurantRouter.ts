import { Router } from "express";
import { globalMiddlewares } from "../middlewares/globalMiddleWares";
import { utils } from "../utils/utils";
import { restaurantController } from "../controllers/restaurantController";
import { restaurantValidators } from "../validators/restaurantValidators";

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
      "/getRestaurants",
      globalMiddlewares.auth,
      globalMiddlewares.adminRole,
      restaurantController.getRestaurants,
    );
    this.router.get(
      "/nearbyRestaurants",
      globalMiddlewares.auth,
      restaurantValidators.getNearbyRestaurants(),
      globalMiddlewares.checkError,
      restaurantController.getNearbyRestaurants,
    );
    this.router.get(
      "/searchNearbyRestaurants",
      globalMiddlewares.auth,
      restaurantValidators.searchNearbyRestaurants(),
      globalMiddlewares.checkError,
      restaurantController.searchNearbyRestaurants,
    );
  }

  postRoutes() {
    this.router.post(
      "/create",
      globalMiddlewares.auth,
      globalMiddlewares.adminRole,
      new utils().Multer.single("restaurantImages"),
      restaurantValidators.addRestaurant(),
      globalMiddlewares.checkError,
      restaurantController.addRestaurants,
    );
  }

  patchRoutes() {}
  putRoutes() {}
  deleteRoutes() {}
}

export default new cityRouter().router;
