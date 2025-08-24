"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProcessEnv = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
class ProcessEnv {
    static get Port() {
        return Number(process.env.PORT || '3000');
    }
    static get Symbol() {
        return process.env.SYMBOL || 'BTCUSDT';
    }
    static get Frequency() {
        return Number(process.env.FREQUENCY_IN_SEC || '10') * 1000;
    }
    static get Commission() {
        return (Number(process.env.COMMISSION || '0.1')) / 100;
    }
}
exports.ProcessEnv = ProcessEnv;
//# sourceMappingURL=process-env.js.map