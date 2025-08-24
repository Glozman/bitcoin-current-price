"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const process_env_1 = require("./utils/process-env");
const current_price_routes_1 = __importDefault(require("./routes/current-price.routes"));
const current_price_service_1 = require("./services/current-price.service");
const PORT = (process_env_1.ProcessEnv.Port);
const app = (0, express_1.default)();
// Register routes
app.use("/api", current_price_routes_1.default);
app.listen(PORT, () => {
    console.log(`Bitcoin current price microservice running on port ${PORT}`);
    (0, current_price_service_1.updateCurrentPrice)().catch(err => console.error("Failed to update latest price on service load:", err));
});
//# sourceMappingURL=server.js.map