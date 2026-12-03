import { Request, Response, NextFunction } from "express";
import Address from "../models/Address";
import { HttpError } from "../errors/HttpError";
import { title } from "node:process";

export class addressController {
  static async addAddress(req: Request, res: Response, next: NextFunction) {
    const data = req.body;
    const user_id = (req as any).user.user_id;
    try {
      const addressData = {
        user_id,
        title: data.title,
        address: data.address,
        house: data.house,
        landmark: data.landmark,
        lat: data.lat,
        lng: data.lng,
      };
      const address = await new Address(addressData).save();
      // delete address.user_id;
      //delete address.__v
      const response_address = {
        title : address.title,
        landmark : address.landmark,
        lat : address.lat,
        lng : address.lng, 
        house : address.house,
        address : address.address,
        created_at : address.created_at,
        updated_at : address.updated_at
      }
      res.send(response_address);
    } catch (e) {
      next(e);
    }
  }

  static async getAddress(req: Request, res: Response, next: NextFunction) {
    const user_id = (req as any).user.user_id;
    const perPage = 5;
    const currentPage = parseInt((req as any).query.page) || 1;
    const prevPage: number | null = currentPage == 1 ? null : currentPage - 1;
    let nextPage: number | null = currentPage + 1;
    try {
      const address_doc_count = await Address.countDocuments({user_id : user_id})
      //send empty array if no document is found in  filter query
      if(!address_doc_count){
        return res.json({
        addresses : [],
        perPage,
        currentPage,
        prevPage,
        nextPage : null,
        totalPages : 0,
        // totalRecords : address_doc_count
      })
      }
      const totalPages = Math.ceil(address_doc_count/perPage);
      if(totalPages ==0 || totalPages == currentPage ){
        nextPage = null;
      }
      if(totalPages < currentPage){
        //throw new Error("No More Addresses available")
        throw("No More Addresses Available")
      }
      const addresses = await Address.find({ user_id } , {user_id : 0, __v : 0}).skip((currentPage * perPage ) - perPage).limit(perPage);
      return res.json({
        addresses,
        perPage,
        currentPage,
        prevPage,
        nextPage,
        totalPages
        // totalRecords : address_doc_count
      })
    } catch (e) {
      next(e);
    }
  }
  static async deleteAddress(req: Request, res: Response, next: NextFunction) {
    try {
      const user_id = (req as any).user.user_id;
      const { id } = req.params;
      const deleted = await Address.findOneAndDelete({
        user_id: user_id,
        _id: id,
      });
      if (!deleted) {
        return res.status(404).json({ message: "Address Not Found" });
      }
      res.json({
        success: true,
        message: "Address Successfully Deleted",
      });
    } catch (e) {
      next(e);
    }
  }
  static async getAddressById(req: Request, res: Response, next: NextFunction) {
    try {
      const user_id = (req as any).user.user_id;
      const { id } = req.params;
      const address = await Address.findOne({
        user_id: user_id,
        _id: id,
        projection : {user_id : 0 , __v : 0}
      },);
      res.send({
        address,
      });
    } catch (e) {
      next(e);
    }
  }
  static async editAddress(req: Request, res: Response, next: NextFunction) {
    const user_id = (req as any).user.user_id;
    const { id } = req.params;
    const data = req.body;
    try {
      const address = await Address.findOneAndUpdate(
        {
          user_id,
          _id: id,
        },
        {
          title: data.title,
          address: data.address,
          house: data.house,
          landmark: data.landmark,
          lat: data.lat,
          lng: data.lng,
          updated_at: new Date(),
        },
        {
          returnDocument: "after",
          projection : {user_id : 0 , __v : 0}
        },
      );
      if (address){
        res.send(address);
      }else{
        throw new HttpError(400, "Address Doesn\t Exist")
      }
        
    } catch (e) {
      next(e);
    }
    
  }

  static async checkAddress( req : Request , res : Response , next : NextFunction){
      const user_id = (req as any).user.user_id;
      const data = req.query;
      const lat = Number(req.query.lat);
      const lng = Number(req.query.lng);
      try{
        const addresses = await Address.find(
          {user_id , lat , lng } , 
          {user_id : 0 , __v : 0})
        res.send(addresses)
      }catch(e){
        next(e)
      }
  }

  static async getLimitedAddresses(req: Request, res: Response, next: NextFunction) {
    const user_id = (req as any).user.user_id;
    const limit = Number(req.query.limit);
    try {
      const addresses = await Address.find({ user_id } , {user_id : 0, __v : 0}).limit(limit);
      res.send(addresses);
    } catch (e) {
      next(e);
    }
  }
}
