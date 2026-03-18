import express from 'express';
import dotenv from 'dotenv';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import cors from 'cors';
import routes from './routes/index'
import config from './config/config';

dotenv.config();

const app = express();



app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: process.env.SOCKET_IO_ORIGIN || '*', credentials: true }));



app.use(session({
    name: 'regpet.sid',
    secret: config.sessionKey,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: config.database }),
    cookie: { maxAge: 24 * 60 * 60 * 1000, httpOnly: true }
}));



app.use('api/hanna', routes)



export default app