import { Request, Response, NextFunction } from "express";
import Item from "../models/Item";
import Category from "../models/Category";

export class itemController {
  static async addItems(req: Request, res: Response, next: NextFunction) {
    const itemData = req.body;
    const path = (req as any).file.path;
    try {
      //create Item
      let item_data: any = {
        name: itemData.name,
        status: itemData.status,
        price: parseInt(itemData.price),
        veg: itemData.veg,
        category_id: itemData.category_id,
        restaurant_id: itemData.restaurant_id,
        cover: path,
      };

      if (itemData.description)
        item_data = {
          ...item_data,
          description: itemData.description,
        };
      const ItemDoc = await new Item(item_data).save();
      res.send(ItemDoc);
    } catch (e) {
      next(e);
    }
  }

  static async getMenu(req: Request, res: Response, next: NextFunction) {
    const restaurant = (req as any).restaurant;
    // const res_id = req.params.restaurantId;
    // const res_id = restaurant_id;
    try {
      const categories = await Category.find({restaurant_id : restaurant._id} , {__v : 0});
      const items = await Item.find({
        status : true,
        restaurant_id : restaurant._id
      })
      res.json({
        restaurant,
        categories,
        items,
      })
    } catch (e) {
      next(e);
    }
  }
}
