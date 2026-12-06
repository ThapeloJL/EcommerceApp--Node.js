import { Request, Response, NextFunction } from "express";
import Store from "../models/Store";
import { utils } from "../utils/utils";
import User from "../models/User";
import Category from "../models/Category";

export class storeController {
  static async addStores(req: Request, res: Response, next: NextFunction) {
   // const path = (req as any).file.path;
    const store = req.body;
    try {
      //create store user
      const hash = await utils.encryptPassword(store.password);
      const verification_token = utils.generateVerificationToken(6);
      const data = {
        name: store.name,
        email:store.email,
        verification_token,
        verification_token_time: Date.now() + new utils().max_token_time,
        mobile: store.mobile,
        password: hash,
        type: "store",
        status: "active",
      };
      
      let user = await new User(data).save();

      //create store
      let store_data: any = {
        name: store.store_name,
        location: JSON.parse(store.location),
        address: store.address,
        status: store.status,
        city_id: store.city_id,
        user_id: user._id,
        //  openTime: store.openTime,
      // closeTime: store.closeTime,

      };
      if(store.openTime) store_data = {...store_data, openTime : store.openTime }
      if(store.closeTime) store_data = {...store_data, closeTime : store.closeTime }
      if(req.file) store_data = {...store_data , cover : req.file.path }
      if (store.description)
        store_data = {
          ...store_data,
          description: store.description,
        };
      const storeDoc = await new Store(store_data).save();
      res.send(storeDoc);
    } catch (e) {
      next(e);
    }
  }

  static async getNearbystores(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    const data = req.query;
    // const EARTH_RADIUS_MILE = 3963.2;
    const EARTH_RADIUS_KM = 6378.1;

    const perPage = 10;
    const currentPage = parseInt((req as any).query.page) || 1;
    const prevPage: number | null = currentPage == 1 ? null : currentPage - 1;
    let nextPage: number | null = currentPage + 1;
    try {
      const stores_doc_count = await Store.countDocuments({
        status: "active",
        location: {
          $geoWithin: {
            $centerSphere: [
              [parseFloat(String(data.lng)), parseFloat(String(data.lat))],
              parseFloat(String(data.radius)) / 1.6 / EARTH_RADIUS_KM,
            ],
          },
        },
      });
      //send empty array if no document on filter query exists
      if (!stores_doc_count) {
        res.json({
          stores: [],
          perPage,
          currentPage,
          prevPage,
          nextPage: null,
          totalPages: 0,
          // totalRecords : stores_doc_count
        });
      }
      const totalPages = Math.ceil(stores_doc_count / perPage);
      if (totalPages == 0 || totalPages == currentPage) {
        nextPage = null;
      }
      if (totalPages < currentPage) {
        //throw new Error("No More Addresses available")
        throw "No More stores Available";
      }

      const stores = await Store.find({
        status: "active",
        location: {
          // $nearSphere: {
          //   $geometry: {
          //     type: "Point",
          //     coordinates: [
          //       parseFloat(String(data.lng)),
          //       parseFloat(String(data.lat)),
          //     ],
          //   },
          //   $maxDistance: Number(data.radius ?? 0) * EARTH_RADIUS_KM,
          // },
          $geoWithin: {
            $centerSphere: [
              [parseFloat(String(data.lng)), parseFloat(String(data.lat))],
              parseFloat(String(data.radius)) / 1.6 / EARTH_RADIUS_KM,
            ],
          },
        },
      })
        .skip(perPage * currentPage - perPage)
        .limit(perPage);

      // res.send(stores);

      res.json({
        stores,
        perPage,
        currentPage,
        prevPage,
        nextPage,
        totalPages,
        // totalRecords : stores_doc_count
      });
    } catch (e) {
      next(e);
    }
  }

  static async searchstores(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    const data = req.query;
    const name = typeof data.name === "string" ? data.name : "";
    // const EARTH_RADIUS_MILE = 3963.2;
    const EARTH_RADIUS_KM = 6378.1;

    const perPage = 10;
    const currentPage = parseInt((req as any).query.page) || 1;
    const prevPage: number | null = currentPage == 1 ? null : currentPage - 1;
    let nextPage: number | null = currentPage + 1;
    try {
      const stores_doc_count = await Store.countDocuments({
        status: "active",
        name: { $regex: name, $options: "i" },
        location: {
          // $nearSphere: {
          //   $geometry: {
          //     type: "Point",
          //     coordinates: [
          //       parseFloat(String(data.lng)),
          //       parseFloat(String(data.lat)),
          //     ],
          //   },
          //   $maxDistance: Number(data.radius ?? 0) * EARTH_RADIUS_KM,
          // },
          $geoWithin: {
            $centerSphere: [
              [parseFloat(String(data.lng)), parseFloat(String(data.lat))],
              parseFloat(String(data.radius)) / 1.6 / EARTH_RADIUS_KM,
            ],
          },
        },
      });
      if (!stores_doc_count) {
        res.json({
          stores: [],
          perPage,
          currentPage,
          prevPage,
          nextPage: null,
          totalPages: 0,
          // totalRecords : stores_doc_count
        });
      }
      const totalPages = Math.ceil(stores_doc_count / perPage);
      if (totalPages == 0 || totalPages == currentPage) {
        nextPage = null;
      }
      if (totalPages < currentPage) {
        //throw new Error("No More Addresses available")
        throw "No More stores Available";
      }
      const stores = await Store.find({
        status: "active",
        name: { $regex: name, $options: "i" },
        location: {
          $geoWithin: {
            $centerSphere: [
              [parseFloat(String(data.lng)), parseFloat(String(data.lat))],
              parseFloat(String(data.radius)) / 1.6 / EARTH_RADIUS_KM,
            ],
          },
        },
      })
        .skip(perPage * currentPage - perPage)
        .limit(perPage);

      res.json({
        stores,
        perPage,
        currentPage,
        prevPage,
        nextPage,
        totalPages,
        // totalRecords : stores_doc_count
      });
    } catch (e) {
      next(e);
    }
  }

  static async getStores(req: Request, res: Response, next: NextFunction) {
    try {
      const stores = await Store.find({
        status: "active",
      });

      res.send(stores);
    } catch (e) {
      next(e);
    }
  }
}

// const banners = await Banner.find({ status: true });
// res.json({
//   stores,
//   banners,
// });

// location: {
//   $nearSphere: {
//     $geometry: {
//       type: "Point",
//       coordinates: [parseFloat(String(data.lng)), parseFloat(String(data.lat))],
//     },
//     $maxDistance: Number(data.radius ?? 0) * METERS_PER_KM,
//   },
// },
