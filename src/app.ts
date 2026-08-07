import express, { Express } from "express";

export function createApp(): Express {
    const app = express();

    app.get("/health", (_req, res) => {
        res.status(200).json({
            success: true,
            message: "Server is healthy",
            timestamp: new Date().toISOString(),
            version: "1.0.0"
        });
    });

    return app;
}