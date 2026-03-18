import mongoose from 'mongoose';
import { config } from 'dotenv';


export default async function connectDB(){
    try {
        await mongoose.connect(process.env.MONGODB_URI as string);
        console.log('MongoDB connected');
    } 
    catch (err) {
        console.error('MongoDB connection error', err);
        throw err;
    }
};
