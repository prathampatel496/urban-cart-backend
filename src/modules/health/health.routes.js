import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

router.get("/",(req, res)=>{
    const dbStates = ["disconnected", "connected", "connecting", "disconnecting"];

    req.statusCode(200).json({
        success: true,
        message: "UrbanCart API is healthy",
        data: {
            uptimeSeconds: Math.floor(process.uptime()),
            database: dbStates[mongoose.connection.readyState] || "unknown",
            timestamp: new Date().toISOString(),
        },
    });
});

export default router;