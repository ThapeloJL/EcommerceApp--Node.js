import { Request, Response, NextFunction } from "express";
import Cart from "../models/Cart";

export class cartController {
 static async addToCart(req: Request, res: Response, next: NextFunction) {
    const data = req.body;
    const user_id = (req as any).user.user_id;
    try {
      let cartData: any = {
        products: JSON.parse(data.products),
        status: data.status,
        total: data.total,
        // grandTotal: data.grandTotal,
        // deliveryCharge: data.deliveryCharge,
      };
      
      if (data.instruction)
        cartData = { ...cartData, instruction: data.instruction };
      let update_cart: any = await Cart.findOneAndUpdate(
        { user_id },
        {
          ...cartData,
        },
        {
            returnDocument : "after",
            projection : {
                __v : 0,
                user_id : 0,
                __id : 0
            }
        }
      );
      if (!update_cart) {
        cartData = { ...cartData, user_id };
        const cart = await new Cart(cartData).save();
        update_cart = {
          products: cart.products,
          instruction: cart.instruction || null,
          total: cart.total,
          status: cart.status,
          created_at: cart.created_at,
          updated_at: cart.updated_at,
          //grandTotal: cart.grandTotal,
          // deliveryCharge: cart.deliveryCharge,
          
        };
        console.log(update_cart)
      }

      res.send(update_cart);
    } catch (e) {
      next(e);
    }
    
  }
  static async getUserCart(req: Request, res: Response, next: NextFunction) {
    const user_id = (req as any).user.user_id;
    console.log(user_id)
    try {
      const cart = await Cart.find({ user_id }, { user_id: 0, __v: 0 , _id : 0 })
     res.send(cart);
    } catch (e) {
      next(e);
    }
  }
}
