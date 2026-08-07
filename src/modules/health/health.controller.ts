import { Request, Response } from "express";

import { successResponse } from "../../core/response.js";

export class HealthController {

    public getHealth(
        _req: Request,
        res: Response
    ): void {

        res.status(200).json(
            successResponse(
                "Server is healthy",
                {
                    timestamp: new Date().toISOString(),
                    version: "1.0.0"
                }
            )
        );

    }

}