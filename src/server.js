import app from "./app.js";
import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";

async function startServer(){
    await connectDB();


    app.listen(env.port,  ()=>{
        console.log(`UrbanCart server running in ${env.nodeEnv} mode at PORT ${env.port}`)
    });
}

startServer();