import { createServer, Server } from "node:http";
import { Express } from "express";

export function createHttpServer(app: Express): Server {
    return createServer(app);
}