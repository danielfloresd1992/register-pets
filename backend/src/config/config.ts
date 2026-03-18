import { config } from 'dotenv';


config();

type Tyoeconfig = {
    portHttp: number,
    portSocket: number,
    database: string,
    sessionKey: string
}


export default {
    portHttp : process.env.PORT_HTTP || 3050,
    portSocket: process.env.PORT_SOCKET || 30705,
    database: process.env.MONGODB_URI || 'http://localhost:3000',
    sessionKey: process.env.SESSION_SECRET || '*GRER41G8/jwfg{4rg0fr52ge.'
}