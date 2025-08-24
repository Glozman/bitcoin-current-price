# Bitcoin Price API

1. Build the Docker image:
   ```bash
   docker build -t bitcoin-price .
   ```
2. Run the container:
   ```bash
   docker run -p 3000:3000 bitcoin-price-api
   ```

## API Endpoint
- `GET /current-price` — Returns the current Bitcoin price.


