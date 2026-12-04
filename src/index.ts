
import "dotenv/config";
import { Server } from './server';

let server = new Server().app
const port = process.env.PORT || 3000;
process.env.TZ = "Africa/Johannesburg"

server.listen(port, (error?: Error) => {
    if (error) {
        console.error('Failed to start:', error.message);
        process.exit(1);
    }
    console.log(`Server is running at port ${port}`);
});
