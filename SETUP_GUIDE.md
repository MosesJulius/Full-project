# 🚀 Setup & Running Guide

## Prerequisites
- **Java 17+** installed
- **Node.js 18+** installed
- **MySQL 8.0+** running
- **Git** (optional but recommended)

---

## Step 1: Backend Setup

### 1.1 Configure Database
Edit `Business-management\src\main\resources\application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/management
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.hibernate.ddl-auto=update
```

### 1.2 Create MySQL Database
```sql
CREATE DATABASE IF NOT EXISTS management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 1.3 Build Backend
```powershell
cd "c:\Full project\Business-management"

# Build with Maven
mvn clean install

# Run the application
mvn spring-boot:run
```

**Expected Output:**
```
Tomcat started on port(s): 8080
Started BusinessManagementApplication
```

✅ Backend is running on `http://localhost:8080`

---

## Step 2: Frontend Setup

### 2.1 Install Dependencies
```powershell
cd "c:\Full project\business-management-sysytem"

npm install
```

### 2.2 Create Environment File
Copy `.env.example` to `.env`:
```powershell
copy .env.example .env
```

Or manually create `.env`:
```
REACT_APP_API_BASE_URL=http://localhost:8080/api
```

### 2.3 Start Frontend
```powershell
npm start
```

**Expected Output:**
```
webpack compiled successfully
Compiled successfully!
You can now view erp-frontend in the browser.
  Local:            http://localhost:3000
```

✅ Frontend is running on `http://localhost:3000`

---

## Verification Checklist

- [ ] Backend running on `http://localhost:8080`
- [ ] Frontend running on `http://localhost:3000`
- [ ] MySQL database is accessible
- [ ] No CORS errors in browser console
- [ ] Login page loads successfully
- [ ] Can create a test user and login

---

## Testing the Connection

### Test 1: Check Backend Health
```powershell
curl http://localhost:8080/api/health
```

### Test 2: Test Login
Open browser and navigate to `http://localhost:3000/login`

Try default credentials or create a new user:
1. Navigate to `http://localhost:3000/user/new`
2. Fill in registration form
3. Submit
4. Login with the new credentials

### Test 3: Browser Console
Open DevTools (F12) and check:
- No red errors
- Token is stored in localStorage
- API calls are successful (check Network tab)

---

## Common Issues & Solutions

### Issue: "Cannot GET /api/health"
**Problem**: Backend is not running
**Solution**: 
```powershell
cd "c:\Full project\Business-management"
mvn spring-boot:run
```

### Issue: CORS Error in Browser
**Problem**: Frontend can't reach backend
**Solution**: Ensure `SecurityConfig.java` has correct CORS:
```java
configuration.setAllowedOrigins(List.of("http://localhost:3000"));
```

### Issue: Database Connection Error
**Problem**: MySQL not running or wrong credentials
**Solution**:
```powershell
# Start MySQL (if using MariaDB/XAMPP)
# Verify credentials in application.properties
# Create database: CREATE DATABASE management;
```

### Issue: npm install fails
**Problem**: Node.js not installed or old version
**Solution**:
```powershell
# Check Node version (should be 18+)
node --version

# If old, update from https://nodejs.org
```

### Issue: Port 3000 or 8080 already in use
**Solution**: Kill the process or change port
```powershell
# For Port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# For Port 8080
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

---

## Development Workflow

### Terminal 1: Backend
```powershell
cd "c:\Full project\Business-management"
mvn spring-boot:run
```

### Terminal 2: Frontend
```powershell
cd "c:\Full project\business-management-sysytem"
npm start
```

### Terminal 3: Database (if needed)
```powershell
# Keep MySQL running in background
# or use XAMPP/MariaDB control panel
```

---

## Build for Production

### Backend Build
```powershell
cd "c:\Full project\Business-management"
mvn clean package -DskipTests

# JAR file will be in target/ folder
java -jar target/Business-management-0.0.1-SNAPSHOT.jar
```

### Frontend Build
```powershell
cd "c:\Full project\business-management-sysytem"
npm run build

# Optimized build in build/ folder
# Deploy the build/ folder to a web server
```

---

## Useful Commands

### Backend
```powershell
# Clean build
mvn clean install

# Run tests
mvn test

# Check dependencies
mvn dependency:tree

# Skip tests on build
mvn clean install -DskipTests
```

### Frontend
```powershell
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Check for unused packages
npm ls

# Update packages
npm update
```

---

## Database Management

### View Tables
```sql
USE management;
SHOW TABLES;
```

### Clear Database (Reset)
```sql
USE management;
DROP DATABASE management;
CREATE DATABASE management;
```

Then restart backend to recreate tables.

---

## Performance Optimization

### Backend
- Spring Boot cache configuration
- Database indexing
- Query optimization
- Connection pooling

### Frontend
- Code splitting with React Router
- Lazy loading components
- Image optimization
- Bundle analysis: `npm run build --analyze`

---

## Next Steps

1. ✅ Configure both backend and frontend
2. ✅ Start both applications
3. ✅ Test authentication flow
4. ✅ Verify API calls work
5. ✅ Test all major features
6. ✅ Set up CI/CD pipeline
7. ✅ Deploy to production

---

**Last Updated**: November 2024
