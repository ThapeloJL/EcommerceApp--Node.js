import { Router } from "express";
import { globalMiddlewares } from "../middlewares/globalMiddleWares";
import { utils } from "../utils/utils";
import { orderValidators } from "../validators/orderValidators";
import { orderController } from "../controllers/orderController";


class orderRouter {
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
          "/userOrders",
          globalMiddlewares.auth,
          orderController.getUserOrders,
        );
  }

  postRoutes() {
    this.router.post("/create", globalMiddlewares.auth,  orderValidators.placeOrder(), globalMiddlewares.checkError, orderController.placeOrder)
  }

  patchRoutes() {

  }
  putRoutes() {

  }
  deleteRoutes() {
  
  }
}

export default new orderRouter().router;