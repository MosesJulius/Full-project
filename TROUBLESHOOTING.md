# 🔧 Troubleshooting & Debugging Guide

## Frontend Issues

### 1. CORS Errors
**Error**: `Access to XMLHttpRequest has been blocked by CORS policy`

**Root Cause**: Backend CORS configuration doesn't allow frontend origin

**Solution**:
1. Check `SecurityConfig.java`:
```java
configuration.setAllowedOrigins(List.of("http://localhost:3000", "http://localhost:3001"));
configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
configuration.setAllowedHeaders(Arrays.asList("*"));
configuration.setMaxAge(3600L);
```

2. If using production domain, update accordingly:
```java
configuration.setAllowedOrigins(List.of("https://yourdomain.com"));
```

3. Restart backend after changes

---

### 2. 401 Unauthorized Errors
**Error**: `Request failed with status code 401`

**Root Cause**: Missing or invalid JWT token

**Solutions**:
1. Check if token is stored:
```javascript
// Open browser console (F12)
console.log(localStorage.getItem('token'));
```

2. If token is missing, login again:
   - Go to `http://localhost:3000/login`
   - Enter credentials
   - Token should appear in localStorage

3. If token exists but still 401, it might be expired:
```javascript
// Check token in localStorage
const token = localStorage.getItem('token');
// Logout and login again
localStorage.removeItem('token');
localStorage.removeItem('user');
```

---

### 3. API Endpoint Returns 404
**Error**: `GET /api/endpoint 404 Not Found`

**Root Cause**: Endpoint doesn't exist on backend

**Solution**:
1. Verify endpoint exists in controller:
```bash
# Search for endpoint
grep -r "@GetMapping\|@PostMapping" "c:\Full project\Business-management\src"
```

2. Check correct URL format in `api.js`
3. Verify HTTP method (GET, POST, PUT, DELETE)

---

### 4. Network Timeout
**Error**: `Request timeout after 30000ms`

**Root Cause**: Backend not responding or network issue

**Solutions**:
1. Verify backend is running:
```powershell
curl http://localhost:8080/api/health
```

2. Check browser network tab (F12):
   - Should see request to `http://localhost:8080/api/...`
   - If no request, check `api.js` baseURL

3. Increase timeout in `api.js`:
```javascript
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,  // Increase to 60 seconds
});
```

---

### 5. "Cannot find module" Error
**Error**: `Error: Cannot find module 'axios'`

**Solution**:
```powershell
cd "c:\Full project\business-management-sysytem"
npm install
```

---

### 6. Environment Variable Not Working
**Issue**: `process.env.REACT_APP_API_BASE_URL` is undefined

**Solution**:
1. Create `.env` file in frontend root:
```
REACT_APP_API_BASE_URL=http://localhost:8080/api
```

2. Variables must start with `REACT_APP_`

3. Restart frontend:
```powershell
npm start
```

---

## Backend Issues

### 1. Database Connection Error
**Error**: `java.sql.SQLException: Access denied for user 'root'@'localhost'`

**Root Cause**: Wrong MySQL credentials

**Solution**:
1. Update `application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/management
spring.datasource.username=root
spring.datasource.password=yourpassword
```

2. Verify MySQL is running:
```powershell
# For XAMPP
C:\xampp\mysql\bin\mysql -u root -p

# Should prompt for password (if set)
```

3. Create database if missing:
```sql
CREATE DATABASE management CHARACTER SET utf8mb4;
```

---

### 2. Port 8080 Already in Use
**Error**: `Port 8080 is already in use`

**Solution**:
```powershell
# Find process using port 8080
netstat -ano | findstr :8080

# Kill the process (replace <PID> with actual PID)
taskkill /PID <PID> /F

# Or change port in application.properties
server.port=8081
```

---

### 3. Compilation Error
**Error**: `[ERROR] COMPILATION ERROR`

**Root Cause**: Java version or dependency issue

**Solution**:
1. Verify Java 17+:
```powershell
java -version
```

2. Clean and rebuild:
```powershell
mvn clean install -DskipTests
```

3. Check for missing dependencies:
```powershell
mvn dependency:tree | findstr "FAIL"
```

---

### 4. Controller Not Found
**Error**: `No mapping for GET /api/endpoint`

**Root Cause**: Controller not mapped correctly

**Solution**:
1. Verify controller exists:
```bash
ls "c:\Full project\Business-management\src\main\java\com\example\Business\management\controller"
```

2. Check `@RestController` and `@RequestMapping`:
```java
@RestController
@RequestMapping("/api/endpoint")
public class EndpointController {
    @GetMapping("")
    public ResponseEntity<?> getAll() {
        return ResponseEntity.ok("...");
    }
}
```

3. Restart backend

---

### 5. JWT Token Validation Fails
**Error**: `JWT claims set to an unsupported date format`

**Root Cause**: JWT secret or token format issue

**Solution**:
1. Check JWT secret in `application.properties`:
```properties
app.jwt.secret=yoursecretkey
app.jwt.expiration=3600000
```

2. Verify JwtAuthenticationFilter:
```java
// Should validate token correctly
Claims claims = Jwts.parserBuilder()
    .setSigningKey(getSigningKey())
    .build()
    .parseClaimsJws(jwt)
    .getBody();
```

---

## Debugging Techniques

### Frontend Debugging

**1. Browser DevTools (F12)**
- Console: Check for errors
- Network: Monitor API calls
- Application: Check localStorage/sessionStorage
- Elements: Inspect HTML elements

**2. React DevTools Extension**
- Install from Chrome Web Store
- Inspect component tree
- Check props and state

**3. Redux DevTools (if using Redux)**
- Monitor state changes
- Time-travel debugging
- Action history

**4. Logging**
```javascript
// Add to api.js for debugging
api.interceptors.request.use((config) => {
  console.log('📤 Request:', config.method.toUpperCase(), config.url);
  return config;
});

api.interceptors.response.use(
  (response) => {
    console.log('📥 Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('❌ Error:', error.response?.status, error.message);
    return Promise.reject(error);
  }
);
```

---

### Backend Debugging

**1. Logging**
```properties
# application.properties
logging.level.root=INFO
logging.level.com.example.Business.management=DEBUG
```

**2. Add Log Statements**
```java
import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestController
public class UserController {
    @GetMapping("/{id}")
    public ResponseEntity<?> getUser(@PathVariable Long id) {
        log.info("Fetching user with ID: {}", id);
        log.debug("Query parameters: {}", id);
        return ResponseEntity.ok(new UserDto());
    }
}
```

**3. Use IDE Debugger**
- Set breakpoints (click line number)
- Run: `mvn spring-boot:run`
- Step through code
- Inspect variables

---

## Performance Issues

### Frontend Slow
**Solutions**:
1. Check bundle size:
```powershell
npm run build --analyze
```

2. Enable React.StrictMode check
3. Use React DevTools Profiler
4. Lazy load components

### Backend Slow
**Solutions**:
1. Check query performance:
```properties
logging.level.org.hibernate.SQL=DEBUG
logging.level.org.hibernate.type.descriptor.sql.BasicBinder=TRACE
```

2. Add database indexes
3. Use pagination for large datasets
4. Enable query caching

---

## Security Issues

### Sensitive Data in Console
**Issue**: API keys or tokens logged

**Solution**:
```javascript
// Don't log sensitive data
console.log('Token:', token); // ❌ Bad
console.log('API request initiated'); // ✅ Good
```

### Credentials in Source Code
**Solution**:
- Use `.env` files
- Never commit `.env` to git
- Use different credentials per environment

---

## Data Sync Issues

### Data Not Updating
**Solution**:
1. Check if API call succeeded:
```javascript
try {
  const response = await userService.getAll();
  console.log('Data received:', response.data);
} catch (error) {
  console.error('API error:', error);
}
```

2. Verify component re-renders:
```javascript
useEffect(() => {
  console.log('Component mounted/updated');
  // Fetch data here
}, [dependency]);
```

### Cache Issues
**Solution**:
```javascript
// Clear localStorage
localStorage.clear();

// Or clear specific items
localStorage.removeItem('token');
localStorage.removeItem('user');
```

---

## Quick Diagnostic Checklist

- [ ] Backend running on port 8080?
- [ ] Frontend running on port 3000?
- [ ] MySQL connected?
- [ ] CORS configured?
- [ ] Token in localStorage?
- [ ] API endpoint exists?
- [ ] Correct HTTP method?
- [ ] Request payload valid?
- [ ] No console errors?
- [ ] Network calls successful?

---

## Getting Help

### Check Logs
```powershell
# Backend logs
Get-Content "c:\Full project\Business-management\target\spring.log"

# Frontend logs (DevTools console)
```

### Check Network Traffic
- Open DevTools → Network tab
- Perform action
- Check request/response details

### Git Check
```powershell
cd "c:\Full project"
git status
git log --oneline
```

---

**Last Updated**: November 2024
