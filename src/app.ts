import express, { Express } from "express";
import { requestLogger } from "./middleware/requestLogger";
import { successResponse } from "./core/response";
import { errorHandler } from "./middleware/errorHandler";
import { AppError } from "./core/errors/AppErrors";

export function createApp(): Express {
    const app = express();

    app.use(requestLogger);

    app.get("/health", (_req, res) => {
        res.status(200).json(
            successResponse(
                "Server is healthy",
                {
                    timestamp: new Date().toISOString(),
                    version: "1.0.0"
                }
            )
        );
    });

    app.get("/error", () => {

        throw new AppError(
            400,
            "TEST_ERROR",
            "This is a test error."
        );

    });
    
    app.use(errorHandler);

    return app;
}