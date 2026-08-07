import dotenv from "dotenv";

import {
    requireNumber
} from "./validators.js";

dotenv.config();

export const env = {

    nodeEnv: process.env.NODE_ENV ?? "development",

    port: requireNumber("PORT")

};