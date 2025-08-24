export type PriceResponse = {
    symbol: string,
    bidPrice: string,
    bidQty: string,
    askPrice: string,
    askQty: string
}

export type CurrentPrice = {
    symbol?: string,
    bidPrice?: string,
    askPrice?: string,
    midPrice?: string,
    time?: Date,
    source: string,
}