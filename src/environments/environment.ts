export interface Environment{
    db_uri : string,
    jwt_secret_key : string,
    jwt_refresh_secret_key: string,
    // gmail_auth:{
    //   user : string,
    //   pass : string,
    // }
    redis:{
      username?: string,
      password? : string,
      host : string,
      port : number,
    }
}

export function getEnvironmentVariables() {
  const isProduction = process.env.NODE_ENV === "production";
  const jwtSecretKey = isProduction ? "JWT_SECRET_KEY_PROD" : "JWT_SECRET_KEY_DEV";
  const jwtRefreshSecretKey = isProduction ? "JWT_REFRESH_SECRET_KEY_PROD" :"JWT_REFRESH_SECRET_KEY_DEV";
  const redisUsername = isProduction? "SERVER_REDIS_USERNAME" : "LOCAL_REDIS_USERNAME";
  const redisPassword = isProduction? "SERVER_REDIS_PASSWORD":"LOCAL_REDIS_PASSWORD";
  const redisHost = isProduction? "SERVER_REDIS_HOST":"LOCAL_REDIS_HOST";
  const redisPort = isProduction? "SERVER_REDIS_PORT":"LOCAL_REDIS_PORT";
  const requiredVariable = (name: string): string => {
    const value = process.env[name];
    if (!value) {
      throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
  };

  return {
    db_uri: requiredVariable("DB_URI"),
    jwt_secret_key: requiredVariable(jwtSecretKey),
    jwt_refresh_secret_key : requiredVariable(jwtRefreshSecretKey),
    // gmail_auth: {
    //   user: requiredVariable("GMAIL_USER"),
    //   pass: requiredVariable("GMAIL_APP_PASSWORD"),
    // },
    redis:{
      username : requiredVariable(redisUsername),
      password : requiredVariable(redisPassword),
      host : requiredVariable(redisHost),
      port : Number(requiredVariable(redisPort)),
    }
  };
}