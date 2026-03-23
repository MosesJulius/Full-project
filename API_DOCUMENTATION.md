# 📚 Complete API Documentation

## Base URL
```
http://localhost:8080/api
```

## Authentication
All endpoints (except `/auth/login`) require JWT token in header:
```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Endpoints

### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response (200):
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "id": 1,
  "email": "user@example.com",
  "name": "John Doe",
  "role": "ADMIN"
}
```

### Logout
```
POST /auth/logout
Authorization: Bearer <token>

Response (200):
{
  "message": "Logged out successfully"
}
```

### Change Password
```
POST /auth/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword"
}

Response (200):
{
  "message": "Password changed successfully"
}
```

---

## 👥 User Endpoints

### Get All Users
```
GET /users
Authorization: Bearer <token>

Response (200):
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "ADMIN",
    "status": "ACTIVE"
  }
]
```

### Get User by ID
```
GET /users/{id}
Authorization: Bearer <token>

Response (200):
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "role": "ADMIN",
  "status": "ACTIVE"
}
```

### Create User
```
POST /users
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "password": "password123",
  "role": "MANAGER"
}

Response (201):
{
  "id": 2,
  "name": "Jane Smith",
  "email": "jane@example.com",
  "role": "MANAGER",
  "status": "ACTIVE"
}
```

### Update User
```
PUT /users/{id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Smith Updated",
  "role": "HR"
}

Response (200):
{
  "id": 2,
  "name": "Jane Smith Updated",
  "email": "jane@example.com",
  "role": "HR"
}
```

### Deactivate User
```
DELETE /users/{id}
Authorization: Bearer <token>

Response (204):
No content
```

---

## 📦 Product Endpoints

### Get All Products
```
GET /products
Authorization: Bearer <token>

Response (200):
[
  {
    "id": 1,
    "name": "Product A",
    "sku": "SKU001",
    "price": 100.00,
    "quantity": 50,
    "status": "ACTIVE"
  }
]
```

### Get Product by ID
```
GET /products/{id}
Authorization: Bearer <token>

Response (200):
{
  "id": 1,
  "name": "Product A",
  "sku": "SKU001",
  "description": "Description",
  "price": 100.00,
  "quantity": 50,
  "reorderLevel": 10,
  "status": "ACTIVE"
}
```

### Get Product by SKU
```
GET /products/sku/{sku}
Authorization: Bearer <token>

Response (200):
{ "id": 1, "name": "Product A", ... }
```

### Search Products
```
GET /products/search?q=keyword
Authorization: Bearer <token>

Response (200):
[
  { "id": 1, "name": "Product A", ... }
]
```

### Create Product
```
POST /products
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "New Product",
  "sku": "SKU002",
  "description": "Product description",
  "price": 150.00,
  "quantity": 100,
  "reorderLevel": 20,
  "supplier": "Supplier Name"
}

Response (201):
{
  "id": 2,
  "name": "New Product",
  "sku": "SKU002",
  ...
}
```

### Update Product
```
PUT /products/{id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Product",
  "price": 160.00,
  "quantity": 95
}

Response (200):
{
  "id": 2,
  "name": "Updated Product",
  ...
}
```

### Delete Product
```
DELETE /products/{id}
Authorization: Bearer <token>

Response (204):
No content
```

### Get Low Stock Products
```
GET /products/low-stock
Authorization: Bearer <token>

Response (200):
[
  {
    "id": 1,
    "name": "Product A",
    "quantity": 5,
    "reorderLevel": 10
  }
]
```

### Get Inventory Value
```
GET /products/inventory-value
Authorization: Bearer <token>

Response (200):
{
  "totalValue": 15000.00,
  "totalItems": 250
}
```

---

## 💰 Sales Endpoints

### Get All Sales
```
GET /sales
Authorization: Bearer <token>

Response (200):
[
  {
    "id": 1,
    "saleNumber": "SALE001",
    "customer": "Customer Name",
    "total": 500.00,
    "status": "COMPLETED",
    "date": "2024-11-17"
  }
]
```

### Get Sale by ID
```
GET /sales/{id}
Authorization: Bearer <token>

Response (200):
{
  "id": 1,
  "saleNumber": "SALE001",
  "customer": "Customer Name",
  "items": [
    {
      "productId": 1,
      "productName": "Product A",
      "quantity": 5,
      "unitPrice": 100.00
    }
  ],
  "total": 500.00,
  "tax": 50.00,
  "status": "COMPLETED"
}
```

### Create Sale
```
POST /sales
Authorization: Bearer <token>
Content-Type: application/json

{
  "customer": "Customer Name",
  "items": [
    {
      "productId": 1,
      "quantity": 5
    }
  ]
}

Response (201):
{
  "id": 1,
  "saleNumber": "SALE001",
  "total": 500.00,
  "status": "PENDING"
}
```

### Process Payment
```
POST /sales/{id}/payment?amount=500.00&paymentMethod=CASH
Authorization: Bearer <token>

Response (200):
{
  "id": 1,
  "status": "PAID",
  "paidAmount": 500.00,
  "paymentMethod": "CASH"
}
```

### Update Sale Status
```
PUT /sales/{id}/status?status=COMPLETED
Authorization: Bearer <token>

Response (200):
{
  "id": 1,
  "status": "COMPLETED"
}
```

### Cancel Sale
```
POST /sales/{id}/cancel
Authorization: Bearer <token>

Response (200):
{
  "id": 1,
  "status": "CANCELLED"
}
```

### Get Sales by Date Range
```
GET /sales/date-range?startDate=2024-01-01&endDate=2024-12-31
Authorization: Bearer <token>

Response (200):
[ { "id": 1, ... } ]
```

### Get Sales Summary
```
GET /sales/summary?startDate=2024-01-01&endDate=2024-12-31
Authorization: Bearer <token>

Response (200):
{
  "totalSales": 10,
  "totalAmount": 5000.00,
  "averageAmount": 500.00,
  "bestSeller": "Product A"
}
```

---

## 📊 Inventory Endpoints

### Get Stock Summary
```
GET /inventory/stock-summary
Authorization: Bearer <token>

Response (200):
{
  "totalItems": 500,
  "lowStockItems": 5,
  "totalValue": 50000.00
}
```

### Get Low Stock Alerts
```
GET /inventory/low-stock-alerts
Authorization: Bearer <token>

Response (200):
[
  {
    "productId": 1,
    "productName": "Product A",
    "currentStock": 5,
    "reorderLevel": 10
  }
]
```

### Get Stock Movements
```
GET /inventory/movements/product/{productId}
Authorization: Bearer <token>

Response (200):
[
  {
    "date": "2024-11-17",
    "type": "IN",
    "quantity": 50,
    "reference": "PURCHASE001"
  }
]
```

### Create Stock Adjustment
```
POST /inventory/adjustments
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": 1,
  "quantity": 10,
  "reason": "Inventory count adjustment",
  "type": "ADJUSTMENT"
}

Response (201):
{
  "id": 1,
  "status": "PENDING",
  "quantity": 10
}
```

### Approve Stock Adjustment
```
POST /inventory/adjustments/{adjustmentId}/approve
Authorization: Bearer <token>

Response (200):
{
  "id": 1,
  "status": "APPROVED"
}
```

---

## 🛒 Purchase Endpoints

### Get All Purchase Orders
```
GET /purchases/orders
Authorization: Bearer <token>

Response (200):
[
  {
    "id": 1,
    "orderNumber": "PO001",
    "supplier": "Supplier Name",
    "total": 2000.00,
    "status": "PENDING"
  }
]
```

### Get Purchase Order by ID
```
GET /purchases/orders/{id}
Authorization: Bearer <token>

Response (200):
{
  "id": 1,
  "orderNumber": "PO001",
  "supplier": "Supplier Name",
  "items": [
    {
      "productId": 1,
      "productName": "Product A",
      "quantity": 50,
      "unitPrice": 40.00
    }
  ],
  "total": 2000.00,
  "status": "PENDING"
}
```

### Create Purchase Order
```
POST /purchases/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "supplier": "Supplier Name",
  "items": [
    {
      "productId": 1,
      "quantity": 50
    }
  ]
}

Response (201):
{
  "id": 1,
  "orderNumber": "PO001",
  "status": "PENDING"
}
```

### Receive Goods
```
POST /purchases/orders/{id}/receive
Authorization: Bearer <token>
Content-Type: application/json

{
  "receivedQuantities": {
    "1": 50
  },
  "notes": "Goods received in good condition"
}

Response (200):
{
  "id": 1,
  "status": "RECEIVED",
  "receivedDate": "2024-11-17"
}
```

---

## 💸 Expense Endpoints

### Get All Expenses
```
GET /expenses
Authorization: Bearer <token>

Response (200):
[
  {
    "id": 1,
    "description": "Office supplies",
    "amount": 200.00,
    "category": "SUPPLIES",
    "status": "PENDING"
  }
]
```

### Create Expense
```
POST /expenses
Authorization: Bearer <token>
Content-Type: application/json

{
  "description": "Office supplies",
  "amount": 200.00,
  "category": "SUPPLIES",
  "date": "2024-11-17"
}

Response (201):
{
  "id": 1,
  "description": "Office supplies",
  "status": "PENDING"
}
```

### Approve Expense
```
POST /expenses/{id}/approve
Authorization: Bearer <token>

Response (200):
{
  "id": 1,
  "status": "APPROVED"
}
```

### Get Expense Summary
```
GET /expenses/summary?startDate=2024-01-01&endDate=2024-12-31
Authorization: Bearer <token>

Response (200):
{
  "totalExpenses": 10,
  "totalAmount": 2000.00,
  "byCategory": {
    "SUPPLIES": 500.00,
    "UTILITIES": 1500.00
  }
}
```

---

## 💼 Asset Endpoints

### Get All Assets
```
GET /assets
Authorization: Bearer <token>

Response (200):
[
  {
    "id": 1,
    "name": "Computer",
    "type": "IT_EQUIPMENT",
    "purchasePrice": 1000.00,
    "purchaseDate": "2023-01-01",
    "status": "ACTIVE"
  }
]
```

### Get Asset by ID
```
GET /assets/{id}
Authorization: Bearer <token>

Response (200):
{
  "id": 1,
  "name": "Computer",
  "type": "IT_EQUIPMENT",
  "purchasePrice": 1000.00,
  "purchaseDate": "2023-01-01",
  "depreciation": 20,
  "currentValue": 800.00,
  "status": "ACTIVE"
}
```

### Create Asset
```
POST /assets
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Printer",
  "type": "IT_EQUIPMENT",
  "purchasePrice": 500.00,
  "purchaseDate": "2024-11-17",
  "depreciation": 25
}

Response (201):
{
  "id": 2,
  "name": "Printer",
  "status": "ACTIVE"
}
```

### Get Asset Depreciation
```
GET /assets/{id}/depreciation
Authorization: Bearer <token>

Response (200):
{
  "assetId": 1,
  "originalPrice": 1000.00,
  "currentValue": 800.00,
  "totalDepreciation": 200.00,
  "yearlyDepreciation": 100.00
}
```

---

## 📈 Report Endpoints

### Get Profit & Loss Report
```
GET /reports/profit-loss?startDate=2024-01-01&endDate=2024-12-31
Authorization: Bearer <token>

Response (200):
{
  "period": "2024",
  "revenue": 50000.00,
  "expenses": 20000.00,
  "profit": 30000.00,
  "profitMargin": 60.0
}
```

### Get Balance Sheet
```
GET /reports/balance-sheet?date=2024-11-17
Authorization: Bearer <token>

Response (200):
{
  "date": "2024-11-17",
  "assets": 100000.00,
  "liabilities": 30000.00,
  "equity": 70000.00
}
```

### Get Cash Flow Report
```
GET /reports/cash-flow?startDate=2024-01-01&endDate=2024-12-31
Authorization: Bearer <token>

Response (200):
{
  "period": "2024",
  "operatingCashFlow": 25000.00,
  "investingCashFlow": -5000.00,
  "financingCashFlow": -2000.00,
  "netCashFlow": 18000.00
}
```

---

## 💰 Payroll Endpoints

### Get All Payroll Periods
```
GET /payroll/periods
Authorization: Bearer <token>

Response (200):
[
  {
    "id": 1,
    "name": "November 2024",
    "startDate": "2024-11-01",
    "endDate": "2024-11-30",
    "status": "OPEN"
  }
]
```

### Get Payroll Period by ID
```
GET /payroll/periods/{id}
Authorization: Bearer <token>

Response (200):
{
  "id": 1,
  "name": "November 2024",
  "startDate": "2024-11-01",
  "endDate": "2024-11-30",
  "employees": 10,
  "totalSalaries": 50000.00,
  "status": "OPEN"
}
```

### Process Payroll
```
POST /payroll/periods/{id}/process
Authorization: Bearer <token>

Response (200):
{
  "id": 1,
  "status": "PROCESSED",
  "totalSalaries": 50000.00,
  "processedDate": "2024-11-17"
}
```

### Approve Payroll
```
POST /payroll/periods/{id}/approve
Authorization: Bearer <token>

Response (200):
{
  "id": 1,
  "status": "APPROVED"
}
```

---

## 🏦 Bank Reconciliation Endpoints

### Start Reconciliation
```
POST /bank-reconciliation/start
Authorization: Bearer <token>
Content-Type: application/json

{
  "bankName": "Bank ABC",
  "statementDate": "2024-11-30",
  "statementBalance": 50000.00
}

Response (201):
{
  "id": 1,
  "status": "IN_PROGRESS",
  "transactions": [...]
}
```

### Reconcile Transaction
```
POST /bank-reconciliation/{id}/reconcile?transactionId=123&isReconciled=true
Authorization: Bearer <token>

Response (200):
{
  "id": 1,
  "transactionId": 123,
  "reconciled": true
}
```

### Complete Reconciliation
```
POST /bank-reconciliation/{id}/complete
Authorization: Bearer <token>

Response (200):
{
  "id": 1,
  "status": "COMPLETED",
  "difference": 0.00
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Bad Request",
  "message": "Invalid request payload",
  "timestamp": "2024-11-17T10:30:00Z"
}
```

### 401 Unauthorized
```json
{
  "error": "Unauthorized",
  "message": "Invalid or missing token",
  "timestamp": "2024-11-17T10:30:00Z"
}
```

### 403 Forbidden
```json
{
  "error": "Forbidden",
  "message": "Access denied",
  "timestamp": "2024-11-17T10:30:00Z"
}
```

### 404 Not Found
```json
{
  "error": "Not Found",
  "message": "Resource not found",
  "timestamp": "2024-11-17T10:30:00Z"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred",
  "timestamp": "2024-11-17T10:30:00Z"
}
```

---

**Last Updated**: November 2024
