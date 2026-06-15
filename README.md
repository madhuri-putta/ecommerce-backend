# E-Commerce Backend

## Project Description

A basic E-Commerce Backend built using:

- Node.js
- Express.js
- MongoDB
- Mongoose

The project provides:

- User CRUD Operations
- Product CRUD Operations
- Order Management
- REST APIs

---

## Folder Structure

```text
ECommerceBackend
│
├── models
│   ├── usermodel.js
│   ├── productmodel.js
│   └── ordermodel.js
│
├── services
│   ├── userService.js
│   ├── productService.js
│   └── orderService.js
│
├── handlers
│   ├── userhandler.js
│   ├── producthandler.js
│   └── orderhandler.js
│
├── routes
│   ├── userRoutes.js
│   ├── productRoutes.js
│   └── orderRoutes.js
│
├── .env
├── server.js
├── package.json
└── README.md
```

## Installation

```bash
npm install
```

## Run Application

```bash
npm run dev
```

## API Endpoints

### Users

POST /users

GET /users

GET /users/:id

PUT /users/:id

DELETE /users/:id

### Products

POST /products

GET /products

GET /products/:id

PUT /products/:id

DELETE /products/:id

### Orders

POST /orders

GET /orders

## Example Order

```json
{
  "userId": "USER_ID",
  "productId": "PRODUCT_ID",
  "quantity": 2
}
```

## Author

Madhuri