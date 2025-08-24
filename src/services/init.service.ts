import {updateCurrentPrice} from "./current-price.service";

export async function initService(): Promise<any> {
    try {
        console.log('Starting service')
        await updateCurrentPrice();

    } catch (err) {
        console.error('Error starting service:', err);
    }
}

