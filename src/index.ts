
import "dotenv/config";
import { Server } from './server';

const server = new Server();
const port = process.env.PORT || 3000;
process.env.TZ = "Africa/Johannesburg"

server.redisReady.then(() => {
  server.app.listen(port, (error?: Error) => {
      if (error) {
          console.error('Failed to start:', error.message);
          process.exit(1);
      }
      console.log(`Server is running at port ${port}`);
  });
});
