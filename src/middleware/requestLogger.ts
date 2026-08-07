import { Request, Response, NextFunction } from "express";
import { randomUUID } from "node:crypto";

import { logger } from "../infrastructure/logger";

export function requestLogger(
    req: Request,
    res: Response,
    next: NextFunction
): void {

    const requestId = randomUUID();

    const start = process.hrtime.bigint();

    res.on("finish", () => {

        const end = process.hrtime.bigint();

        const duration =
            Number(end - start) / 1_000_000;

        logger.info("Incoming Request", {

            requestId,

            method: req.method,

            path: req.originalUrl,

            status: res.statusCode,

            durationMs: Number(duration.toFixed(2)),

            ip: req.ip

        });

    });

    next();

}