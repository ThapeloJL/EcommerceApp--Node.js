import "dotenv/config";
import { Environment } from "./environment";

export const ProdEnvironment: Environment = {
  db_uri:process.env.DB_URI as string,
  jwt_secret_key : process.env.JWT_SECRET_KEY_PROD as string,
  jwt_refresh_secret_key : process.env.JWT_REFRESH_SECRET_KEY_PROD as string,
  gmail_auth: {
    user: process.env.GMAIL_USER as string,
    pass: process.env.GMAIL_APP_PASSWORD as string,
  },
  redis_url: process.env.REDIS_URL as string,
  
};
