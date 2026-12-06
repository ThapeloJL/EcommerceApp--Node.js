import { Request , Response,NextFunction } from "express";
import SubCategory from "../models/SubCategory";




export class subcategoryController{

    static async getSubCategories(req : Request , res : Response , next : NextFunction){
        
        try{
            
            const sub_categories = await SubCategory.find({} ,{__v: 0 })
            //.populate("restaurant_id").exec()
            res.send(sub_categories)
        }catch(e){
            next(e)
        }
    }
    static async getSubCategoriesByCategory(req : Request , res : Response , next : NextFunction){
        
        try{
            const categoryId = req.params.categoryId
            const sub_categories = await SubCategory.find({category_id : categoryId } ,{__v: 0 })
            //.populate("restaurant_id").exec()
            res.send(sub_categories)
        }catch(e){
            next(e)
        }
    }
    static async addSubCategory(req : Request , res : Response , next : NextFunction){
            const name = req.body.name;
            const status = req.body.status;
            // const path = req.file?.path;
            const category_id = req.body.category_id
            try{
            
                let data : any= {
                    category_id,
                    name, 
                    status,                  
                }
                if(req.file) data = {...data ,photo : req.file.path}
                const sub_category = await new SubCategory(data).save()
                res.send(sub_category)
            }catch(e){
                next(e)
            }
        }
}