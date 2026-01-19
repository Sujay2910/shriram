# Shriram Gul - Backend API

Backend server for Shriram Gul Organic Jaggery business website.

## Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

The server will run on `http://localhost:3000`

## API Endpoints

### Public Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/business` | Get business information |
| GET | `/api/products` | Get all products |
| POST | `/api/orders` | Create a new order |
| POST | `/api/inquiries` | Submit an inquiry |

### Admin Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/orders` | Get all orders |
| GET | `/api/orders/:orderId` | Get single order |
| PATCH | `/api/orders/:orderId` | Update order status |
| GET | `/api/inquiries` | Get all inquiries |
| GET | `/api/stats` | Get dashboard statistics |

## Creating an Order

```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Customer",
    "phone": "9876543210",
    "city": "Pune",
    "pincode": "411001",
    "product": "Organic Jaggery Blocks",
    "quantity": "2 kg",
    "notes": "Please pack well"
  }'
```

## Order Statuses

- `pending` - New order, not yet confirmed
- `confirmed` - Order confirmed
- `processing` - Being prepared
- `shipped` - Dispatched
- `delivered` - Successfully delivered
- `cancelled` - Order cancelled

## Data Storage

Orders and inquiries are stored in JSON files in the `data/` folder:
- `data/orders.json`
- `data/inquiries.json`

For production, consider using a proper database like MongoDB or PostgreSQL.

## Owner Information

- **Owner:** Pralhad Dashrath Nikam
- **Location:** Mathachiwadi, Tal. Phaltan, Dist. Satara, Maharashtra
- **Business:** Shriram Gul - Organic Jaggery
