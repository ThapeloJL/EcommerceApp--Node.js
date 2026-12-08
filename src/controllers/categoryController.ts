import { Request , Response,NextFunction } from "express";
import Category from "../models/Category";
import { AnyAaaaRecord } from "node:dns";



export class categoryController{

    static async getCategories(req : Request , res : Response , next : NextFunction){
        try{
            
            const categories = await Category.find({} ,{__v: 0 })
            //.populate("restaurant_id").exec()
            res.send(categories)
        }catch(e){
            next(e)
        }
    }
    static async addCategory(req : Request , res : Response , next : NextFunction){
            const name = req.body.name;
            const status = req.body.status;
            // const store_id = req.body.store_id;
            // const path = req.file?.path;
            try{
            
                let data : any= {
                    name, 
                    status, 
                    // store_id                 
                }
                if(req.file) data = {...data ,photo : req.file.path}
                const category = await new Category(data).save()
                res.send(category)
            }catch(e){
                next(e)
            }
        }
}