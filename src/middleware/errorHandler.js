import { env } from "../config/env.js";

export function errorHandler(err, req, res, next){

    const statusCode = err.statusCode || 500;
    const message = statusCode === 500 && env.nodeEnv === "production"?"Internal Server Error" : err.message || "Something went wrong";

    if(env.nodeEnv !== "production"){
        console.error(`[Error ${statusCode}]`, err);
    }

    res.status(statusCode).json({
        success: false,
        message,
        ...(env.nodeEnv === "development" && { stack: err.stack}),
    });
}