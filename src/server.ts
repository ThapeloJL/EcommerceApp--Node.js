import express, { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";
import { getEnvironmentVariables } from "./environments/environment";
import userRouter from "./routers/userRouter";
import cors from "cors"
import { HttpError } from "./errors/HttpError";
import bannerRouter from "./routers/bannerRouter";
import cityRouter from "./routers/cityRouter";
import storeRouter from "./routers/storeRouter";
import categoryRouter from "./routers/categoryRouter";
import itemRouter from "./routers/itemRouter";
import addressRouter from "./routers/addressRouter";
import orderRouter from "./routers/orderRouter";
import { Redis } from "./utils/Redis";
import subCategoryRouter from "./routers/subCategoryRouter";
import cartRouter from "./routers/cartRouter";


export class Server {
  public app: express.Application = express();

  constructor() {
    this.setConfigs();
    this.setRoutes();
    this.error404Handler();
    this.handleErrors();
  }

  setConfigs() {
    this.connectMongoDB();
    this.connectRedis()
    this.configureBodyParser();
    this.allowCors()
    
  }

  connectMongoDB() {
    mongoose
      .connect(getEnvironmentVariables().db_uri)
      .then(() => {
        console.log("connected to MongoDB",
        //      {
        //   host: mongoose.connection.host,
        //   database: mongoose.connection.name,
        // }
    );
      })
      .catch((err) => {
        console.log("Failed to connect to MongoDB", err);
        process.exit(1);
      });
  }

  connectRedis(){
    Redis.connectToRedis()
    
  }

  configureBodyParser() {
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(express.json());          // now registered BEFORE routes
  }

  setRoutes() {
    this.app.use("/api/user", userRouter);
    this.app.use("/src/uploads", express.static('src/uploads'));
    this.app.use("/api/banner", bannerRouter);
    this.app.use("/api/city", cityRouter);
    this.app.use("/api/store", storeRouter);
    this.app.use("/api/category", categoryRouter);
    this.app.use("/api/subcategory", subCategoryRouter);
    this.app.use("/api/product", itemRouter);
    this.app.use("/api/address", addressRouter);
    this.app.use("/api/order", orderRouter);
    this.app.use("/api/cart", cartRouter);
  }

  allowCors(){
    this.app.use(cors())
  }

  error404Handler() {
    this.app.use((req: Request, res: Response) => {
      res.status(404).json({ message: "Not Found", status_code: 404 });
    });
  }

  handleErrors() {
    this.app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
      if (res.headersSent) return next(error);

      const isHttpError = error instanceof HttpError;
      const status_code = isHttpError ? error.statusCode : 500;
      const message = isHttpError ? error.message : "Something went wrong. Please try again.";

      if (!isHttpError) console.error(error);   // log the unexpected ones

      res.status(status_code).json({ message, status_code });
    });
  }
}