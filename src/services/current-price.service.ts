import axios from "axios";
import {ProcessEnv} from "../utils/process-env";
import {BINANCE_URL} from "../utils/const";
import {CurrentPrice, PriceResponse} from "../utils/types";

export let currentPrice: CurrentPrice = {
    source: "binance",
};

setInterval(updateCurrentPrice, ProcessEnv.Frequency);

export async function updateCurrentPrice() {
    try {
        console.log('Updating latest price')
        const latestPrice = await getLatestPrice();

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


        const bid = (currentBid * (1 - ProcessEnv.Commission)).toFixed(2);
        const ask = (currentAsk * (1 + ProcessEnv.Commission)).toFixed(2);
        const midPrice = ((Number(bid) + Number(ask)) / 2).toFixed(2);

        currentPrice.askPrice = ask;
        currentPrice.bidPrice = bid;
        currentPrice.time = new Date();
        currentPrice.symbol = latestPrice.symbol;
        currentPrice.midPrice = midPrice;

        console.log(`Current price: ${currentPrice.symbol} ${currentPrice.bidPrice} ${currentPrice.askPrice} ${currentPrice.midPrice} was saved at ${currentPrice.time}`)
    } catch (error) {
        console.error('Error updating current price:', error);
    }
}

async function getLatestPrice(): Promise<PriceResponse | undefined> {
    try {
        const res = await axios.get<PriceResponse>(BINANCE_URL, {params: {symbol: ProcessEnv.Symbol}}
        );
        return res?.data

    } catch (err) {
        console.error('Error fetching current price:', err);
    }
}

