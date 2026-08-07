import { createApp } from "./app.js";
import { createHttpServer } from "./server.js";
import { env } from "./config"
import { logger } from "./infrastructure/logger/logger.js";

async function bootstrap(): Promise<void> {
    const app = createApp();

    const server = createHttpServer(app);
        server.listen(env.port, () => {
            logger.info("Server started", {
            port: env.port,
            environment: env.nodeEnv
        });
    });
}

bootstrap();