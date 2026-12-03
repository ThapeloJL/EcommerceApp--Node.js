import { Router } from "express";
import { globalMiddlewares } from "../middlewares/globalMiddleWares";
import { utils } from "../utils/utils";
import { cityController } from "../controllers/cityController";
import { cityValidators } from "../validators/cityValidators";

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
          "/cities",
          cityController.getCities
        );
  }

  postRoutes() {
    this.router.post("/create", cityValidators.addCity(), globalMiddlewares.checkError, cityController.addCities)
  }

  patchRoutes() {}
  putRoutes() {}
  deleteRoutes() {}
}

export default new cityRouter().router;
