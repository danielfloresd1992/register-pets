

import dotenv from 'dotenv';
import app from  './app';

import { createServer } from 'http';
import connectDB from './config/database';
import { socketManager } from './sockets/socket.io';
import config from './config/config';


dotenv.config();





connectDB().then(() => {
    const PORT = config.portHttp;
    const server = createServer(app);
    server.listen(PORT, () => {
        socketManager.init(server);
        console.log(`Backend listening on port ${PORT}`);
    });
})
.catch((err) => {
    console.error(err);
    process.exit(1);
});
