"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.currentPrice = void 0;
exports.updateCurrentPrice = updateCurrentPrice;
const axios_1 = __importDefault(require("axios"));
const process_env_1 = require("../utils/process-env");
const const_1 = require("../utils/const");
exports.currentPrice = {
    source: "binance",
};
setInterval(updateCurrentPrice, process_env_1.ProcessEnv.Frequency);
function updateCurrentPrice() {
    return __awaiter(this, void 0, void 0, function* () {
        console.log('Updating latest price');
        const latestPrice = yield getLatestPrice();
        if (!latestPrice) {
            console.error('Failed to fetch latest price');
            return;
        }
        const currentBid = Number(latestPrice.bidPrice);
        const currentAsk = Number(latestPrice.askPrice);
        if (isNaN(currentBid) || isNaN(currentAsk)) {
            console.error("Invalid bid/ask values from Binance:", {
                bid: latestPrice.bidPrice,
                ask: latestPrice.askPrice,
            });
            return;
        }
        const bid = (currentBid * (1 - process_env_1.ProcessEnv.Commission)).toFixed(2);
        const ask = (currentAsk * (1 + process_env_1.ProcessEnv.Commission)).toFixed(2);
        const midPrice = ((Number(bid) + Number(ask)) / 2).toFixed(2);
        exports.currentPrice.askPrice = ask;
        exports.currentPrice.bidPrice = bid;
        exports.currentPrice.time = new Date();
        exports.currentPrice.symbol = latestPrice.symbol;
        exports.currentPrice.midPrice = midPrice;
        console.log(`Current price: ${exports.currentPrice.symbol} ${exports.currentPrice.bidPrice} ${exports.currentPrice.askPrice} ${exports.currentPrice.midPrice} was saved at ${exports.currentPrice.time}`);
    });
}
function getLatestPrice() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const res = yield axios_1.default.get(const_1.BINANCE_URL, { params: { symbol: process_env_1.ProcessEnv.Symbol } });
            return res === null || res === void 0 ? void 0 : res.data;
        }
        catch (err) {
            console.error('Error fetching current price:', err);
        }
    });
}
//# sourceMappingURL=current-price.service.js.map