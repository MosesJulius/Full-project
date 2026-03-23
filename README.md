# 🚀 Business Management System - Complete Setup Guide

## Overview

This is a full-stack business management system with:
- **Backend**: Spring Boot REST API (Java 17, MySQL)
- **Frontend**: React SPA with TypeScript (React 18, Tailwind CSS)
- **Authentication**: JWT-based
- **Features**: User Management, Products, Sales, Inventory, Expenses, Payroll, Assets, Reports, Banking

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Quick Start](#quick-start)
3. [Project Structure](#project-structure)
4. [Configuration](#configuration)
5. [Running the Application](#running-the-application)
6. [API Documentation](#api-documentation)
7. [Troubleshooting](#troubleshooting)
8. [Additional Resources](#additional-resources)

---

## Prerequisites

### Required
- **Java 17+** - [Download](https://www.oracle.com/java/technologies/downloads/#java17)
- **Maven 3.9+** - [Download](https://maven.apache.org/download.cgi)
- **Node.js 18+** - [Download](https://nodejs.org/)
- **MySQL 8.0+** - [Download](https://dev.mysql.com/downloads/mysql/)

### Verify Installation
```powershell
java -version
mvn --version
node --version
npm --version
```

---

## Quick Start

### Option 1: Automated Setup (Recommended)

**For Windows PowerShell:**
```powershell
cd "c:\Full project"
.\START_BOTH.ps1
```

**For Windows CMD:**
```cmd
cd c:\Full project
START_BOTH.bat
```

This will start both backend and frontend in separate terminal windows.

### Option 2: Manual Setup

#### Terminal 1: Backend
```powershell
cd "c:\Full project\Business-management"
mvn spring-boot:run
```

#### Terminal 2: Frontend
```powershell
cd "c:\Full project\business-management-sysytem"
npm install
npm start
```

#### Expected Output
```
Backend: Tomcat started on port(s): 8080
Frontend: Compiled successfully! You can now view erp-frontend in the browser.
```

### Access Application
- Frontend: http://localhost:3000
- Backend: http://localhost:8080
- API: http://localhost:8080/api

---

## Project Structure

```
c:\Full project\
├── Business-management/                    # Backend (Spring Boot)
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/Business/management/
│   │   │   │   ├── config/               # Configuration classes
│   │   │   │   ├── controller/           # REST Controllers
│   │   │   │   ├── service/              # Business logic
│   │   │   │   ├── model/                # Entity classes
│   │   │   │   ├── repository/           # Data access
│   │   │   │   ├── dto/                  # Data transfer objects
│   │   │   │   ├── exception/            # Custom exceptions
│   │   │   │   ├── security/             # Security filters
│   │   │   │   └── util/                 # Utility classes
│   │   │   └── resources/
│   │   │       └── application.properties # Configuration
│   │   └── test/                         # Test classes
│   ├── pom.xml                           # Maven configuration
│   └── mvnw                              # Maven wrapper
│
├── business-management-sysytem/          # Frontend (React)
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/                   # Shared components
│   │   │   ├── users/                    # User components
│   │   │   ├── products/                 # Product components
│   │   │   ├── sales/                    # Sales components
│   │   │   └── ...                       # Other feature components
│   │   ├── pages/                        # Page components
│   │   ├── services/                     # API services
│   │   ├── context/                      # React context
│   │   ├── App.js                        # Main app component
│   │   └── index.js                      # Entry point
│   ├── package.json                      # npm dependencies
│   ├── .env.example                      # Environment template
│   └── public/                           # Static files
│
├── INTEGRATION_GUIDE.md                  # Complete integration guide
├── SETUP_GUIDE.md                        # Step-by-step setup
├── API_DOCUMENTATION.md                  # API reference
├── INTEGRATION_EXAMPLES.md               # Code examples
├── TROUBLESHOOTING.md                    # Common issues
├── CONNECTION_SUMMARY.md                 # Quick reference
├── START_BOTH.bat                        # Windows batch launcher
├── START_BOTH.ps1                        # PowerShell launcher
└── README.md                             # This file
```

---

## Configuration

### Backend Configuration

Edit `Business-management\src\main\resources\application.properties`:

```properties
# Server Configuration
server.port=8080
server.address=0.0.0.0

# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/management
spring.datasource.username=root
spring.datasource.password=your_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# Hibernate Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

# JWT Configuration
app.jwt.secret=your_secret_key_here
app.jwt.expiration=3600000

# Email Configuration (Optional)
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=your_email@gmail.com
spring.mail.password=your_app_password

# Logging
logging.level.root=INFO
logging.level.com.example.Business.management=DEBUG
```

### Database Setup

Create MySQL database:

```sql
CREATE DATABASE IF NOT EXISTS management 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE management;

-- Tables will be created automatically by Hibernate
```

### Frontend Configuration

Create `.env` file in `business-management-sysytem`:

```env
REACT_APP_API_BASE_URL=http://localhost:8080/api
REACT_APP_APP_NAME=Business Management System
REACT_APP_VERSION=1.0.0
REACT_APP_ENABLE_DEBUG=true
```

---

## Running the Application

### Start Backend

```powershell
cd "c:\Full project\Business-management"

# First time: Install dependencies
mvn clean install

# Run the application
mvn spring-boot:run
```

### Start Frontend

```powershell
cd "c:\Full project\business-management-sysytem"

# First time: Install dependencies
npm install

# Start development server
npm start
```

### Verify Everything Works

1. Open http://localhost:3000 in browser
2. Navigate to login page
3. Register a new user or login
4. Check browser console (F12) for any errors
5. Check network tab to verify API calls are working

---

## API Documentation

### Base URL
```
http://localhost:8080/api
```

### Authentication
All endpoints (except login) require JWT token:
```
Authorization: Bearer <token>
```

### Major Endpoints

#### Authentication
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user
- `POST /auth/change-password` - Change password

#### Users
- `GET /users` - List all users
- `POST /users` - Create new user
- `GET /users/{id}` - Get user by ID
- `PUT /users/{id}` - Update user
- `DELETE /users/{id}` - Delete user

#### Products
- `GET /products` - List products
- `POST /products` - Create product
- `GET /products/{id}` - Get product by ID
- `PUT /products/{id}` - Update product
- `DELETE /products/{id}` - Delete product
- `GET /products/low-stock` - Get low stock products

#### Sales
- `GET /sales` - List sales
- `POST /sales` - Create sale
- `GET /sales/{id}` - Get sale by ID
- `POST /sales/{id}/payment` - Process payment
- `PUT /sales/{id}/status` - Update sale status

#### Inventory
- `GET /inventory/stock-summary` - Stock summary
- `GET /inventory/low-stock-alerts` - Low stock alerts
- `POST /inventory/adjustments` - Create adjustment

#### Expenses
- `GET /expenses` - List expenses
- `POST /expenses` - Create expense
- `POST /expenses/{id}/approve` - Approve expense

#### Reports
- `GET /reports/profit-loss` - P&L report
- `GET /reports/balance-sheet` - Balance sheet
- `GET /reports/cash-flow` - Cash flow report

For complete API documentation, see `API_DOCUMENTATION.md`

---

## Troubleshooting

### Issue: CORS Error
**Solution**: Check SecurityConfig.java has correct CORS settings
```java
configuration.setAllowedOrigins(List.of("http://localhost:3000"));
```

### Issue: 401 Unauthorized
**Solution**: Verify JWT token is in localStorage
```javascript
console.log(localStorage.getItem('token'));
```

### Issue: Cannot connect to database
**Solution**: Verify MySQL is running and credentials are correct
```powershell
# Test connection
mysql -u root -p management
```

### Issue: Port already in use
**Solution**: Kill the process or change port
```powershell
# Find process using port 8080
netstat -ano | findstr :8080

# Kill process
taskkill /PID <PID> /F
```

For more issues, see `TROUBLESHOOTING.md`

---

## Build for Production

### Backend Build
```powershell
cd "c:\Full project\Business-management"
mvn clean package -DskipTests

# JAR file created at:
# target/Business-management-0.0.1-SNAPSHOT.jar
```

### Frontend Build
```powershell
cd "c:\Full project\business-management-sysytem"
npm run build

# Optimized build created at:
# build/
```

---

## Development Tips

### Frontend
- Install React DevTools browser extension
- Use `npm start` for live reload during development
- Use `console.log()` and DevTools debugger
- Check Network tab (F12) to debug API calls

### Backend
- Use `logging.level.com.example.Business.management=DEBUG` for debugging
- Set breakpoints in IDE and run in debug mode
- Check logs for SQL queries: `logging.level.org.hibernate.SQL=DEBUG`

### Database
- Use MySQL Workbench or command line to inspect data
- Run: `SELECT * FROM <table>;`
- Monitor queries with: `SET SESSION sql_mode='';`

---

## Features

### User Management
- User registration and login
- Role-based access control (ADMIN, MANAGER, HR, etc.)
- User profile management
- Password change

### Product & Inventory
- Product CRUD operations
- SKU management
- Stock level tracking
- Low stock alerts
- Inventory adjustments

### Sales
- Create and manage sales orders
- Process payments
- Track sales status
- Sales reports and summaries
- Point of Sale (POS) interface

### Purchases
- Purchase order creation
- Supplier management
- Goods receipt
- Purchase tracking

### Expenses
- Expense submission
- Approval workflow
- Expense categorization
- Expense reports

### Payroll
- Payroll period management
- Salary processing
- Payroll approval
- Payroll reports

### Assets
- Asset registration
- Depreciation tracking
- Asset scheduling
- Asset reports

### Financial Reports
- Profit & Loss statements
- Balance sheets
- Cash flow reports

### Banking
- Bank reconciliation
- Transaction matching
- Reconciliation reports

---

## Security Considerations

- ✅ JWT authentication implemented
- ✅ Password hashing with BCrypt
- ✅ CORS configured for development
- ⚠️ Update CORS for production domains
- ⚠️ Never hardcode secrets in source code
- ⚠️ Use environment variables for sensitive data
- ⚠️ Implement refresh token rotation
- ⚠️ Enable HTTPS in production

---

## Performance Optimization

### Frontend
- Implement code splitting
- Use lazy loading for routes
- Enable caching in service worker
- Optimize bundle size
- Use React.memo for expensive components

### Backend
- Add database indexes
- Implement query pagination
- Use caching (Redis)
- Connection pooling
- Query optimization

---

## Support & Documentation

| Document | Purpose |
|----------|---------|
| `INTEGRATION_GUIDE.md` | Complete integration overview |
| `SETUP_GUIDE.md` | Detailed setup instructions |
| `API_DOCUMENTATION.md` | Full API reference |
| `TROUBLESHOOTING.md` | Common issues & solutions |
| `INTEGRATION_EXAMPLES.md` | Code examples |
| `CONNECTION_SUMMARY.md` | Quick reference |

---

## FAQ

**Q: How do I reset the database?**
A: Delete the database and restart the application. Hibernate will recreate all tables.

**Q: Can I use a different database?**
A: Yes, update `spring.jpa.properties.hibernate.dialect` and add the appropriate driver.

**Q: How do I add a new feature?**
A: Create controller → service → repository in backend, then create API service and components in frontend.

**Q: Is this production-ready?**
A: Not yet. Implement the security considerations mentioned above before deploying.

**Q: Can I deploy this to the cloud?**
A: Yes, follow cloud provider instructions for Spring Boot apps (Docker, AWS, Azure, Heroku).

---

## Contributing

To contribute to this project:
1. Create a feature branch
2. Make changes
3. Test thoroughly
4. Create a pull request

---

## License

This project is provided as-is for educational and business purposes.

---

## Support

For issues or questions:
1. Check `TROUBLESHOOTING.md`
2. Review `INTEGRATION_EXAMPLES.md`
3. Check `API_DOCUMENTATION.md`
4. Review browser console and backend logs

---

**Last Updated**: November 2024
**Version**: 1.0.0
**Status**: ✅ Ready for Development

---

## Quick Links

- 🚀 **Get Started**: See "Quick Start" section above
- 📚 **Documentation**: See supporting markdown files
- 🔧 **Configure**: Edit `application.properties` and `.env`
- 🐛 **Debug**: Open browser DevTools (F12) or IDE debugger
- 📝 **API Docs**: Read `API_DOCUMENTATION.md`

