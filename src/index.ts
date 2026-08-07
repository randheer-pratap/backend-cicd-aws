import { createApp } from "./app.js";
import { createHttpServer } from "./server.js";

const PORT = 3000;

async function bootstrap(): Promise<void> {
    const app = createApp();

    const server = createHttpServer(app);

    server.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
}

bootstrap();