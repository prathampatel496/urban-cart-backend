import dotenv from 'dotenv';

dotenv.config();

const requiredEnvVars = ["MONGODB_URI"];

for(const key of requiredEnvVars){
    if(!process.env[key]){
        throw new Error(`Missing required environment varialbe: ${key}`)
    }
}

export const env = {
    nodeEnv: process.env.NODE_ENV || "development",
    port: Number(process.env.PORT) || 4000,
    mongodbUri: process.env.MONGODB_URI,
};