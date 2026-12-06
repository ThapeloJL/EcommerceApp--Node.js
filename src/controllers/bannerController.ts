import { Request , Response,NextFunction } from "express";
import Banner from "../models/Banner";

export class bannerController{

    static async addBanner(req : Request , res : Response , next : NextFunction){
        const path = (req as any).file.path
        try{
            if (!req.file) {
                return res.status(400).send({ message: "Banner file is required" });
            }

            const path = req.file.path;
            let data : any= {
                banner: path,
            }
            // if(req.body.restaurant_id){
            //     data = {...data , restaurant_id : req.body.restaurant_id}
            // }
            const banner = await new Banner(data).save()
            res.send(banner)
        }catch(e){
            next(e)
        }
    }

    static async getBanners(req : Request , res : Response , next : NextFunction){
        try{
            const banners = await Banner.find({status : true})
            res.send(banners)
        }catch(e){
            next(e)
        }
    }
}