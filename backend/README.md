# E-Commerce Agent Backend API

## Overview

The backend is built using Node.js, Express, and MongoDB. It provides authentication, AI-powered conversations, product search, and shopping cart management.

**Product data:** Currently provided by `MockProvider.js` for development.

## Base URL

```text
http://localhost:PORT
```

Replace `PORT` with the port configured in your backend environment.

## Authentication

Protected routes require a valid authentication cookie.

- Register and login establish the authenticated session.
- Logout invalidates the session.
- The authentication cookie is HTTP-only.

For state-changing requests, send the required CSRF headers:

```text
Origin: <your frontend origin>
X-CSRF-Protection: 1
```

Requests must originate from the configured frontend URL.

## API Endpoints

### Health

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/health` | Check backend status | No |

### Authentication

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Login user | No |
| POST | `/api/auth/logout` | Logout user | Yes |
| GET | `/api/auth/me` | Get logged-in user | Yes |

### Conversations

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/conversations` | Create a conversation | Yes |
| GET | `/api/conversations` | Get user's conversations | Yes |
| GET | `/api/conversations/:id` | Get a specific conversation | Yes |
| POST | `/api/conversations/:id/messages` | Send a message to the AI agent | Yes |

### Products

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/api/products/search` | Search available products | No |

Product search currently returns sample products from the mock provider.

### Shopping Cart

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/api/cart` | Get user's cart | Yes |
| GET | `/api/cart/summary` | Get cart summary | Yes |
| POST | `/api/cart/items` | Add product to cart | Yes |
| POST | `/api/cart/optimize` | Optimize cart based on budget and preferences | Yes |
| PATCH | `/api/cart/:productId` | Update product quantity | Yes |
| DELETE | `/api/cart/:productId` | Remove product from cart | Yes |
| DELETE | `/api/cart/clear` | Clear draft cart | Yes |
| PATCH | `/api/cart/approve` | Approve the draft cart | Yes |

All cart write operations require CSRF protection.

## Error Handling

The API returns errors in a consistent format through the central error middleware.

Common HTTP status codes:

| Status | Meaning |
|---|---|
| 400 | Invalid request |
| 401 | Authentication required |
| 404 | Resource not found |
| 409 | Concurrent update conflict |
| 429 | Rate limit exceeded |
| 500 | Internal server error |
| 502 | AI service error or unavailable |
| 504 | AI service timeout |

## Notes

- Product prices are stored in integer paise using `priceMinor`.
- Cart quantities must be between 1 and 10.
- Cart updates use version-based concurrency protection.
- AI responses are generated through the Python FastAPI AI service.
- Payment processing is not included.
- Room visualization is currently deferred.
