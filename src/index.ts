import { createApp } from "./app.js";
import { createHttpServer } from "./server.js";
import { env } from "./config"

async function bootstrap(): Promise<void> {
    const app = createApp();

    const server = createHttpServer(app);

    server.listen(env.port, () => {
        console.log(`🚀 Server running on http://localhost:${env.port}`);
    });
}

bootstrap();