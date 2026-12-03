import { createClient } from "redis";
import { getEnvironmentVariables } from "../environments/environment";

const client = createClient({
  // url : "redis://127.0.0.1:6379",
  // username: getEnvironmentVariables().redis.username,
  // password: getEnvironmentVariables().redis.password,
  socket: {
    host: getEnvironmentVariables().redis.host,
    port: getEnvironmentVariables().redis.port,
  },
});

export class Redis {
  static connectToRedis() {
    //this.client.on("error", (err) => console.log("Redis Client Error", err));
    client
      .connect()
      .then(() => {
        console.log("connected to Redis");
      })
      .catch((e) => {
        throw e;
      });
  }

  static async setValue(
    key: string,
    value: string,
    expires_at?: any,
  ): Promise<any> {
    try {
      let options: any = {};
      if (expires_at) {
        options = {
          EX: expires_at,
        };
      }

      await client.set(key, value, options);
      return;
    } catch (e) {
      console.log(e);
      throw "Server not connected! Please Try Again";
    }
  }
  static async getValue(key: string) {
    try {
      const value = await client.get(key);
      return value;
    } catch (e) {
        throw ("Server Error.Not Connected To Server")
    }
  }
  static async delKey(key: string) {
    await client.del(key);
  }
}
