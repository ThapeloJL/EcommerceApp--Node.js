import "dotenv/config";
import { Environment } from "./environment";

export const ProdEnvironment: Environment = {
  db_uri:process.env.DB_URI as string,
  jwt_secret_key : process.env.JWT_SECRET_KEY_PROD as string,
  jwt_refresh_secret_key : process.env.JWT_REFRESH_SECRET_KEY_PROD as string,
  // gmail_auth: {
  //   user: process.env.GMAIL_USER as string,
  //   pass: process.env.GMAIL_APP_PASSWORD as string,
  // },
  redis:{
      username : process.env.SERVER_REDIS_USERNAME as string,
      password : process.env.SERVER_REDIS_PASSWORD as string,
      host : process.env.SERVER_REDIS_HOST as string,
      port : Number(process.env.SERVER_REDIS_PORT),
    }
  
};