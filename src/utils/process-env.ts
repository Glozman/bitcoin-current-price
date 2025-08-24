import dotenv from 'dotenv';

dotenv.config();

export class ProcessEnv {
    public static get Port(): number {
        return Number(process.env.PORT || '3000');
    }

    public static get Symbol(): string {
        return process.env.SYMBOL || 'BTCUSDT';
    }

    public static get Frequency(): number {
        return Number(process.env.FREQUENCY_IN_SEC || '10') * 1000;
    }

    public static get Commission(): number {
        return (Number(process.env.COMMISSION || '0.1')) / 100;
    }
}