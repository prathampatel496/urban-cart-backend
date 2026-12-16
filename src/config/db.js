import mongoose from 'mongoose';
import {env} from './env.js';

export async function connectDB(){
    try{
        const conn = await mongoose.connect(env.mongodbUri);
        console.log(`MongoDB conneted: ${conn.connection.host}/${conn.connection.name}`);
    }catch(error){
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
}