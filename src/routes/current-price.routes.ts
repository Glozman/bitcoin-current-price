import {Request, Response, Router} from "express";
import {currentPrice} from "../services/current-price.service";

export const router = Router();

router.get("/current-price", (req: Request, res: Response) => {
    if (!currentPrice.symbol) {
        return res.status(503).json({error: "Price data not available yet."});
    }
    res.json(currentPrice);
});

export default router;
