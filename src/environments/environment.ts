export interface Environment {
  db_uri: string;
  jwt_secret_key: string;
  jwt_refresh_secret_key: string;
  gmail_auth: {
    user: string;
    pass: string;
  };
  redis_url: string;
}

export function getEnvironmentVariables(): Environment {
  const isProduction = process.env.NODE_ENV === "production";
  const jwtSecretKey = isProduction ? "JWT_SECRET_KEY_PROD" : "JWT_SECRET_KEY_DEV";
  const jwtRefreshSecretKey = isProduction
    ? "JWT_REFRESH_SECRET_KEY_PROD"
    : "JWT_REFRESH_SECRET_KEY_DEV";
  const requiredVariable = (name: string): string => {
    const value = process.env[name];
    if (!value || !value.trim()) {
      throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
  };

  return {
    db_uri: requiredVariable("DB_URI"),
    jwt_secret_key: requiredVariable(jwtSecretKey),
    jwt_refresh_secret_key: requiredVariable(jwtRefreshSecretKey),
    gmail_auth: {
      user: requiredVariable("GMAIL_USER"),
      pass: requiredVariable("GMAIL_APP_PASSWORD"),
    },
    redis_url: requiredVariable("REDIS_URL"),
  };
}
