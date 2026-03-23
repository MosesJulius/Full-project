# Frontend-Backend Integration Guide

## Project Overview
- **Backend**: Spring Boot 3.5.7 REST API (Java 17)
- **Frontend**: React 18.2.0 with React Router & Tailwind CSS
- **Communication**: Axios with JWT Authentication
- **Port Configuration**: Backend runs on `8080`, Frontend on `3000`

---

## ✅ Current Integration Status

### Already Configured ✓
1. **CORS Setup** - Configured in `SecurityConfig.java`
   - Allows `http://localhost:3000` and `http://localhost:3001`
   - Supports all HTTP methods (GET, POST, PUT, DELETE, OPTIONS, PATCH)

2. **JWT Authentication** - Implemented
   - Token stored in `localStorage`
   - Automatically added to request headers via interceptor
   - Handles 401 responses with auto-logout

3. **API Service Layer** - Fully implemented in `api.js`
   - Centralized Axios configuration
   - All major services (auth, users, products, sales, inventory, etc.)
   - Request/Response interceptors

4. **Authentication Flow**
   - AuthContext provides `login`, `logout`, `loading`, `user`
   - Protected routes in `App.js`
   - Token-based authorization

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (for frontend)
- Java 17+ (for backend)
- MySQL 8.0+

### Environment Setup

#### 1. **Backend Setup**
```bash
cd "c:\Full project\Business-management"

# Configure database in application.properties
# - Update spring.datasource.url
# - Update spring.datasource.username
# - Update spring.datasource.password

# Build and run
mvn clean install
mvn spring-boot:run
```

**Expected**: Backend runs on `http://localhost:8080`

#### 2. **Frontend Setup**
```bash
cd "c:\Full project\business-management-sysytem"

# Install dependencies
npm install

# Start development server
npm start
```

**Expected**: Frontend runs on `http://localhost:3000`

---

## 📋 API Endpoints Summary

### Authentication
- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/logout` - Logout
- `POST /api/auth/change-password` - Change password

### Users
- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Deactivate user

### Products & Inventory
- `GET /api/products` - Get all products
- `POST /api/products` - Create product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product
- `GET /api/inventory/stock-summary` - Stock levels
- `GET /api/inventory/low-stock-alerts` - Low stock alerts

### Sales
- `GET /api/sales` - Get all sales
- `POST /api/sales` - Create sale
- `PUT /api/sales/{id}/status` - Update sale status
- `POST /api/sales/{id}/payment` - Process payment

### Purchases
- `GET /api/purchases/orders` - Get all purchase orders
- `POST /api/purchases/orders` - Create purchase order
- `POST /api/purchases/orders/{id}/receive` - Receive goods

### Expenses
- `GET /api/expenses` - Get all expenses
- `POST /api/expenses` - Create expense
- `POST /api/expenses/{id}/approve` - Approve expense

### Reports
- `GET /api/reports/profit-loss` - P&L report
- `GET /api/reports/balance-sheet` - Balance sheet
- `GET /api/reports/cash-flow` - Cash flow report

### Assets
- `GET /api/assets` - Get all assets
- `POST /api/assets` - Create asset
- `GET /api/assets/{id}/depreciation` - Asset depreciation

### Payroll
- `GET /api/payroll/periods` - Get payroll periods
- `POST /api/payroll/periods/{id}/process` - Process payroll

---

## 🔧 Common Integration Tasks

### 1. **Add a New API Service**
Edit `src/services/api.js`:
```javascript
export const newService = {
  getAll: () => api.get('/endpoint'),
  getById: (id) => api.get(`/endpoint/${id}`),
  create: (data) => api.post('/endpoint', data),
  update: (id, data) => api.put(`/endpoint/${id}`, data),
  delete: (id) => api.delete(`/endpoint/${id}`),
};
```

### 2. **Handle API Errors**
```javascript
try {
  const response = await userService.getAll();
  setUsers(response.data);
} catch (error) {
  const message = error.response?.data?.message || 'Something went wrong';
  setError(message);
}
```

### 3. **Use Authentication**
```javascript
import { useAuth } from '../context/AuthContext';

function MyComponent() {
  const { user, login, logout, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  
  if (!user) {
    return <button onClick={() => login(email, password)}>Login</button>;
  }
  
  return <div>Welcome, {user.name}!</div>;
}
```

---

## 🔐 Security Checklist

- ✅ CORS configured for localhost:3000
- ✅ JWT authentication enabled
- ✅ Password hashing with BCrypt
- ✅ Role-based access control (RBAC)
- ⚠️ **TODO**: Update CORS for production domains
- ⚠️ **TODO**: Use environment variables for sensitive data
- ⚠️ **TODO**: Implement refresh token rotation

---

## 📊 Data Flow Architecture

```
┌─────────────────────┐
│    React Frontend   │
│   (localhost:3000)  │
└──────────┬──────────┘
           │
           │ HTTP Requests
           │ JWT Token in Headers
           │
           ▼
┌─────────────────────────────────────┐
│      Spring Boot Backend            │
│      (localhost:8080)               │
│  ┌──────────────────────────────┐   │
│  │  CORS Filter                 │   │
│  │  Security Config             │   │
│  │  JWT Authentication Filter   │   │
│  └──────────────────────────────┘   │
│                                     │
│  ┌──────────────────────────────┐   │
│  │   REST Controllers           │   │
│  │   - AuthController           │   │
│  │   - UserController           │   │
│  │   - ProductController        │   │
│  │   - etc.                     │   │
│  └──────────────────────────────┘   │
│                                     │
│  ┌──────────────────────────────┐   │
│  │   Services Layer             │   │
│  │   - Business Logic           │   │
│  │   - Validations              │   │
│  └──────────────────────────────┘   │
└──────────┬──────────────────────────┘
           │
           │ Database Queries
           │
           ▼
    ┌─────────────┐
    │   MySQL DB  │
    └─────────────┘
```

---

## 🐛 Troubleshooting

### Issue: CORS Error
**Solution**: Check `SecurityConfig.java` CORS configuration
```java
configuration.setAllowedOrigins(List.of("http://localhost:3000"));
```

### Issue: 401 Unauthorized
**Solution**: Verify JWT token is valid
```javascript
const token = localStorage.getItem('token');
console.log('Token:', token);
```

### Issue: Login Fails
**Solution**: Check backend logs for error details
```bash
# Backend should show: "Login attempt" in console
```

### Issue: Network Errors
**Solution**: Ensure backend is running on port 8080
```bash
# Verify backend is running
curl http://localhost:8080/api/auth/login
```

---

## 📈 Next Steps

1. ✅ Test the connection with a sample request
2. ✅ Verify authentication flow works
3. ✅ Test all API endpoints
4. ✅ Set up environment variables for configuration
5. ✅ Implement error handling UI
6. ✅ Add loading states and spinners
7. ✅ Set up production builds
8. ✅ Configure deployment settings

---

## 📝 Configuration Files

### Backend Configuration
- **`application.properties`** - Database, JWT, Mail settings
- **`SecurityConfig.java`** - CORS, Authentication, Authorization
- **`pom.xml`** - Dependencies and Maven plugins

### Frontend Configuration
- **`package.json`** - Dependencies and scripts
- **`.env`** - Environment variables (create if needed)
- **`tailwind.config.js`** - Tailwind CSS configuration

---

## 🎯 Performance Tips

1. **Implement Caching** - Use React Query for data caching
2. **Pagination** - For large data sets (users, products, sales)
3. **Lazy Loading** - Load components on demand
4. **Code Splitting** - Split bundles for faster initial load
5. **Database Indexing** - Index frequently queried fields

---

**Last Updated**: November 2024
**Status**: ✅ Ready for Testing
