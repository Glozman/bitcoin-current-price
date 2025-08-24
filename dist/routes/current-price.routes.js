"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const current_price_service_1 = require("../services/current-price.service");
exports.router = (0, express_1.Router)();
exports.router.get("/current-price", (req, res) => {
    if (!current_price_service_1.currentPrice.symbol) {
        return res.status(503).json({ error: "Price data not available yet." });
    }
    res.json(current_price_service_1.currentPrice);
});
exports.default = exports.router;
//# sourceMappingURL=current-price.routes.js.map