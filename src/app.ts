import express, { Express } from "express";
import { requestLogger } from "./middleware/requestLogger";
import { successResponse } from "./core/response";
import { errorHandler } from "./middleware/errorHandler";
import { AppError } from "./core/errors/AppErrors";
import { healthRoutes } from "./modules/health";

export function createApp(): Express {
    const app = express();

    app.use(requestLogger);

    app.use(healthRoutes);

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