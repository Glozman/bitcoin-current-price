import express from "express";
import {ProcessEnv} from "./utils/process-env";
import currentPriceRouter from "./routes/current-price.routes";
import {initService} from "./services/init.service";

const PORT = (ProcessEnv.Port);

const app = express();

app.use("/api", currentPriceRouter);

async function startApp() {
    try {
        await initService();
        app.listen(PORT, () => {
            console.log(`Bitcoin current price microservice running on port ${PORT}`);
        });
    } catch (err) {
        console.error('Failed to initialize service:', err);
        process.exit(1);
    }
}

startApp();


