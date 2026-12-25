# Architecture

```mermaid
flowchart LR
    C[React client] -->|HTTP JSON| A[Express API]
    A -->|Read/write| D[(MongoDB)]
    D -->|Product or order data| A
    A -->|JSON response| C
```

The React client presents the shopping pages and sends requests to the Express API. The API routes requests to controllers and services, validates input, reads trusted product data, calculates prices/totals, and creates or retrieves mock orders. MongoDB stores product and order records.

For the customer journey, the client requests product lists and details, manages the cart locally, submits checkout and cart item data to `POST /api/orders`, and requests order confirmation from `GET /api/orders/:id`. The server must look up products and calculate totals rather than trusting prices or totals sent by the client.
