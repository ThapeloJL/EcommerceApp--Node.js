import { Router } from "express";
import { globalMiddlewares } from "../middlewares/globalMiddleWares";
import { cartController } from "../controllers/cartController";
import { cartValidators } from "../validators/cartValidators";


class cartRouter {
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
          "/getCart",
          globalMiddlewares.auth,
          cartController.getUserCart,
        );
  }

  postRoutes() {
    this.router.post("/create", globalMiddlewares.auth,  cartValidators.addToCart(), globalMiddlewares.checkError, cartController.addToCart);
  }

  patchRoutes() {

  }
  putRoutes() {

  }
  deleteRoutes() {
  
  }
}

export default new cartRouter().router;