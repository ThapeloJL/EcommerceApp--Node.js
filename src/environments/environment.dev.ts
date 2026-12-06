import "dotenv/config"
import { Environment } from "./environment";

export const DevEnvironment: Environment = {
  db_uri: process.env.DB_URI as string,
  jwt_secret_key : process.env.JWT_SECRET_KEY_DEV as string,
  jwt_refresh_secret_key : process.env.JWT_REFRESH_SECRET_KEY_DEV as string,
  // gmail_auth: {
  //   user: process.env.GMAIL_USER as string,
  //   pass: process.env.GMAIL_APP_PASSWORD as string,
  // },
  redis:{
      // username: '',
      // password: '',
      host : process.env.REDIS_HOST as string,
      port : Number(process.env.REDIS_PORT),
    }
  
};