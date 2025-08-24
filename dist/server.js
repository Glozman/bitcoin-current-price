"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const process_env_1 = require("./utils/process-env");
const current_price_routes_1 = __importDefault(require("./routes/current-price.routes"));
const init_service_1 = require("./services/init.service");
const PORT = (process_env_1.ProcessEnv.Port);
const app = (0, express_1.default)();
app.use("/api", current_price_routes_1.default);
async function startApp() {
    try {
        await (0, init_service_1.initService)();
        app.listen(PORT, () => {
            console.log(`Bitcoin current price microservice running on port ${PORT}`);
        });
    }
    catch (err) {
        console.error('Failed to initialize service:', err);
        process.exit(1);
    }
}
startApp();
//# sourceMappingURL=server.js.map