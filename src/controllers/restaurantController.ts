import { Request, Response, NextFunction } from "express";
import Restaurant from "../models/Restaurant";
import { utils } from "../utils/utils";
import User from "../models/User";
import Category from "../models/Category";

export class restaurantController {
  static async addRestaurants(req: Request, res: Response, next: NextFunction) {
    const path = (req as any).file.path;
    const restaurant = req.body;
    try {
      //create restaurant user
      const hash = await utils.encryptPassword(req.body.password);
      const verification_token = utils.generateVerificationToken(6);
      const data = {
        name: restaurant.name,
        email: restaurant.email,
        verification_token,
        verification_token_time: Date.now() + new utils().max_token_time,
        mobile: restaurant.mobile,
        password: hash,
        type: "restaurant",
        status: "active",
      };
      let user = await new User(data).save();

      //create restaurant
      let restaurant_data: any = {
        name: restaurant.res_name,
        // short_name: restaurant.short_name,
        location: JSON.parse(restaurant.location),
        address: restaurant.address,
        openTime: restaurant.openTime,
        closeTime: restaurant.closeTime,
        status: restaurant.status,
        cuisines: JSON.parse(restaurant.cuisines),
        price: parseInt(restaurant.price),
        delivery_time: parseInt(restaurant.delivery_time),
        city_id: restaurant.city_id,
        user_id: user._id,
        cover: path,
      };

      if (restaurant.description)
        restaurant_data = {
          ...restaurant_data,
          description: restaurant.description,
        };
      const restaurantDoc = await new Restaurant(restaurant_data).save();

      //create categories
      const categoriesData = JSON.parse(restaurant.categories).map((x: any) => {
        return {
          name: x,
          restaurant_id: restaurantDoc._id,
        };
      });
      const category = Category.insertMany(categoriesData);

      res.send(restaurantDoc);
    } catch (e) {
      next(e);
    }
  }

  static async getNearbyRestaurants(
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
      const restaurants_doc_count = await Restaurant.countDocuments({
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
      if (!restaurants_doc_count) {
        res.json({
          restaurants: [],
          perPage,
          currentPage,
          prevPage,
          nextPage: null,
          totalPages: 0,
          // totalRecords : restaurants_doc_count
        });
      }
      const totalPages = Math.ceil(restaurants_doc_count / perPage);
      if (totalPages == 0 || totalPages == currentPage) {
        nextPage = null;
      }
      if (totalPages < currentPage) {
        //throw new Error("No More Addresses available")
        throw "No More Restaurants Available";
      }

      const restaurants = await Restaurant.find({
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

      // res.send(restaurants);

      res.json({
        restaurants,
        perPage,
        currentPage,
        prevPage,
        nextPage,
        totalPages,
        // totalRecords : restaurants_doc_count
      });
    } catch (e) {
      next(e);
    }
  }

  static async searchNearbyRestaurants(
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
      const restaurants_doc_count = await Restaurant.countDocuments({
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
      if (!restaurants_doc_count) {
        res.json({
          restaurants: [],
          perPage,
          currentPage,
          prevPage,
          nextPage: null,
          totalPages: 0,
          // totalRecords : restaurants_doc_count
        });
      }
      const totalPages = Math.ceil(restaurants_doc_count / perPage);
      if (totalPages == 0 || totalPages == currentPage) {
        nextPage = null;
      }
      if (totalPages < currentPage) {
        //throw new Error("No More Addresses available")
        throw "No More Restaurants Available";
      }
      const restaurants = await Restaurant.find({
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
        restaurants,
        perPage,
        currentPage,
        prevPage,
        nextPage,
        totalPages,
        // totalRecords : restaurants_doc_count
      });
    } catch (e) {
      next(e);
    }
  }

  static async getRestaurants(req: Request, res: Response, next: NextFunction) {
    try {
      const restaurants = await Restaurant.find({
        status: "active",
      });

      res.send(restaurants);
    } catch (e) {
      next(e);
    }
  }
}

// const banners = await Banner.find({ status: true });
// res.json({
//   restaurants,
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
