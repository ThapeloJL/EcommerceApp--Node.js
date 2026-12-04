import { createClient } from "redis";
import { getEnvironmentVariables } from "../environments/environment";

let client: ReturnType<typeof createClient>;

export class Redis {
  private static getClient(): ReturnType<typeof createClient> {
    if (!client) {
      throw new Error(
        "Redis client has not been initialized. Call connectToRedis() first.",
      );
    }

    return client;
  }

  static async connectToRedis(): Promise<void> {
    client = createClient({ url: getEnvironmentVariables().redis_url });
    client.on("error", (err) =>
      console.error("Redis Client Error:", err.message),
    );
    await client.connect();
    console.log("connected to Redis");
  }

  static async setValue(
    key: string,
    value: string,
    expiresInSeconds?: number,
  ): Promise<void> {
    const redisClient = this.getClient();
    if (expiresInSeconds === undefined) {
      await redisClient.set(key, value);
    } else {
      await redisClient.set(key, value, { EX: expiresInSeconds });
    }
  }

  static async getValue(key: string): Promise<string | null> {
    return this.getClient().get(key);
  }

  static async delKey(key: string): Promise<void> {
    await this.getClient().del(key);
  }
}
