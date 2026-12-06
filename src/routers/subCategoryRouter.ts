import { Router } from "express";
import { globalMiddlewares } from "../middlewares/globalMiddleWares";
import { utils } from "../utils/utils";
import { subcategoryController } from "../controllers/subcategoryController";
import { subcategoryValidators } from "../validators/subcategoryValidators";


class subCategoryRouter {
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
          "/getSubCategories",
          globalMiddlewares.auth,
          subcategoryController.getSubCategories,
          
        );
        this.router.get(
          "/getSubCategories/:categoryId",
          globalMiddlewares.auth,
          subcategoryController.getSubCategoriesByCategory,
          
        );
  }

  postRoutes() {
    this.router.post("/create",globalMiddlewares.auth , globalMiddlewares.adminRole, new utils().Multer.single("subCategoryImages"),subcategoryValidators.addSubCategory(), globalMiddlewares.checkError, subcategoryController.addSubCategory)
  }

  patchRoutes() {}
  putRoutes() {}
  deleteRoutes() {}
}

export default new subCategoryRouter().router;