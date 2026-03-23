# 📝 Frontend-Backend Integration Examples

## Example 1: Creating a New Product

### Backend Implementation
```java
// ProductController.java
@PostMapping
public ResponseEntity<?> createProduct(@Valid @RequestBody CreateProductDto dto) {
    Product product = productService.create(dto);
    return ResponseEntity.status(HttpStatus.CREATED).body(new ProductDto(product));
}

// ProductService.java
@Transactional
public Product create(CreateProductDto dto) {
    Product product = new Product();
    product.setName(dto.getName());
    product.setSku(dto.getSku());
    product.setPrice(dto.getPrice());
    product.setQuantity(dto.getQuantity());
    return productRepository.save(product);
}
```

### Frontend Implementation
```javascript
// Pages/Products.js
import { useState } from 'react';
import { productService } from '../services/api';
import ProductForm from '../components/inventory/ProductForm';

export default function Products() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [products, setProducts] = useState([]);

    const handleCreateProduct = async (formData) => {
        try {
            setLoading(true);
            setError(null);
            
            const response = await productService.create(formData);
            console.log('Product created:', response.data);
            
            // Add to list
            setProducts([...products, response.data]);
            
            // Show success message
            alert('Product created successfully!');
            
        } catch (err) {
            const message = err.response?.data?.message || 'Failed to create product';
            setError(message);
            console.error('Create product error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1>Products</h1>
            {error && <div className="error">{error}</div>}
            <ProductForm onSubmit={handleCreateProduct} loading={loading} />
        </div>
    );
}
```

### Request/Response Flow
```
Frontend                          Backend                    Database
   │                                 │                          │
   ├─ POST /api/products ──────────→ │                          │
   │   {                             │                          │
   │     name: "Laptop",             │                          │
   │     sku: "LAP001",              │                          │
   │     price: 1000                 │ ← Validate ────────────→ │
   │   }                             │                          │
   │                                 │ ← Save ────────────────→ │
   │                                 │                    (saved)│
   │ ← 201 Created ───────────────── │                          │
   │ {                               │                          │
   │   id: 5,                        │                          │
   │   name: "Laptop",               │                          │
   │   sku: "LAP001",                │                          │
   │   price: 1000                   │                          │
   │ }                               │                          │
   │                                 │                          │
```

---

## Example 2: Implementing Authentication

### Backend Setup
```java
// JwtAuthenticationFilter.java
@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    @Override
    protected void doFilterInternal(HttpServletRequest request, 
                                   HttpServletResponse response, 
                                   FilterChain filterChain) throws ServletException, IOException {
        try {
            String jwt = getJwtFromRequest(request);
            
            if (jwt != null && validateJwt(jwt)) {
                String userId = getUserIdFromJwt(jwt);
                // Set authentication in context
                // Allow request to proceed
            }
        } catch (Exception e) {
            logger.error("Cannot set user authentication:", e);
        }
        
        filterChain.doFilter(request, response);
    }
}
```

### Frontend Setup
```javascript
// AuthContext.js
import { authService } from '../services/api';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    
    const login = async (email, password) => {
        const response = await authService.login({ email, password });
        const { token, ...userData } = response.data;
        
        // Save token and user
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        
        return { success: true };
    };
    
    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };
    
    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
```

### Using Auth in Components
```javascript
// Pages/Login.js
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await login(email, password);
        
        if (result.success) {
            navigate('/dashboard');
        } else {
            setError(result.error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
            />
            <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
            />
            {error && <div className="error">{error}</div>}
            <button type="submit">Login</button>
        </form>
    );
}
```

---

## Example 3: Form Submission with Validation

### Backend Validation
```java
// CreateUserDto.java
public class CreateUserDto {
    @NotBlank(message = "Name is required")
    private String name;
    
    @Email(message = "Email must be valid")
    private String email;
    
    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;
}

// UserController.java
@PostMapping
public ResponseEntity<?> createUser(@Valid @RequestBody CreateUserDto dto) {
    User user = userService.create(dto);
    return ResponseEntity.status(HttpStatus.CREATED).body(user);
}
```

### Frontend Form with Validation
```javascript
// Components/users/UserForm.js
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { userService } from '../../services/api';

export default function UserForm() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [apiError, setApiError] = useState('');
    const [loading, setLoading] = useState(false);

    const onSubmit = async (data) => {
        try {
            setLoading(true);
            setApiError('');
            
            const response = await userService.create(data);
            console.log('User created:', response.data);
            
            // Reset form
            // Show success message
            alert('User created successfully!');
            
        } catch (error) {
            // Handle validation errors
            if (error.response?.status === 400) {
                setApiError(error.response.data.message || 'Validation failed');
            } else {
                setApiError('An error occurred');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div>
                <label>Name</label>
                <input 
                    {...register('name', { required: 'Name is required' })}
                    type="text"
                />
                {errors.name && <span>{errors.name.message}</span>}
            </div>
            
            <div>
                <label>Email</label>
                <input 
                    {...register('email', { 
                        required: 'Email is required',
                        pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address'
                        }
                    })}
                    type="email"
                />
                {errors.email && <span>{errors.email.message}</span>}
            </div>
            
            <div>
                <label>Password</label>
                <input 
                    {...register('password', { 
                        required: 'Password is required',
                        minLength: {
                            value: 6,
                            message: 'Password must be at least 6 characters'
                        }
                    })}
                    type="password"
                />
                {errors.password && <span>{errors.password.message}</span>}
            </div>
            
            {apiError && <div className="error">{apiError}</div>}
            
            <button type="submit" disabled={loading}>
                {loading ? 'Creating...' : 'Create User'}
            </button>
        </form>
    );
}
```

---

## Example 4: List with Pagination

### Backend Implementation
```java
// UserController.java
@GetMapping
public ResponseEntity<?> getAllUsers(
    @RequestParam(defaultValue = "0") int page,
    @RequestParam(defaultValue = "10") int size
) {
    Page<User> users = userService.getAll(PageRequest.of(page, size));
    return ResponseEntity.ok(users);
}
```

### Frontend Implementation
```javascript
// Pages/Users.js
import { useState, useEffect } from 'react';
import { userService } from '../services/api';
import DataTable from '../components/common/DataTable';

export default function Users() {
    const [users, setUsers] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [totalElements, setTotalElements] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchUsers();
    }, [currentPage, pageSize]);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError('');
            
            const response = await userService.getAll();
            setUsers(response.data.content);
            setTotalElements(response.data.totalElements);
            
        } catch (err) {
            setError('Failed to load users');
            console.error('Fetch users error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
    };

    return (
        <div>
            <h1>Users</h1>
            
            {error && <div className="alert alert-error">{error}</div>}
            
            {loading ? (
                <div>Loading...</div>
            ) : (
                <>
                    <DataTable 
                        data={users}
                        columns={[
                            { header: 'Name', accessor: 'name' },
                            { header: 'Email', accessor: 'email' },
                            { header: 'Role', accessor: 'role' },
                            { header: 'Status', accessor: 'status' }
                        ]}
                    />
                    
                    <div className="pagination">
                        <button 
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 0}
                        >
                            Previous
                        </button>
                        
                        <span>
                            Page {currentPage + 1} of {Math.ceil(totalElements / pageSize)}
                        </span>
                        
                        <button 
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={(currentPage + 1) * pageSize >= totalElements}
                        >
                            Next
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
```

---

## Example 5: Error Handling and Retry Logic

### Backend Error Response
```java
// GlobalExceptionHandler.java
@ExceptionHandler(EntityNotFoundException.class)
public ResponseEntity<?> handleNotFound(EntityNotFoundException e) {
    return ResponseEntity
        .status(HttpStatus.NOT_FOUND)
        .body(new ErrorResponse("NOT_FOUND", e.getMessage()));
}

@ExceptionHandler(ValidationException.class)
public ResponseEntity<?> handleValidation(ValidationException e) {
    return ResponseEntity
        .status(HttpStatus.BAD_REQUEST)
        .body(new ErrorResponse("VALIDATION_ERROR", e.getMessage()));
}
```

### Frontend Error Handling
```javascript
// Utility function with retry logic
export const callApiWithRetry = async (apiCall, maxRetries = 3) => {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const response = await apiCall();
            return response;
        } catch (error) {
            console.error(`Attempt ${attempt} failed:`, error.message);
            
            // Don't retry on 401 or 403
            if (error.response?.status === 401 || error.response?.status === 403) {
                throw error;
            }
            
            // Retry on 5xx errors with exponential backoff
            if (error.response?.status >= 500 && attempt < maxRetries) {
                const delay = Math.pow(2, attempt) * 1000; // 2s, 4s, 8s
                console.log(`Retrying after ${delay}ms...`);
                await new Promise(resolve => setTimeout(resolve, delay));
                continue;
            }
            
            throw error;
        }
    }
};

// Usage in component
async function fetchData() {
    try {
        const response = await callApiWithRetry(() => productService.getAll());
        setData(response.data);
    } catch (error) {
        setError(error.response?.data?.message || 'Failed to fetch');
    }
}
```

---

## Example 6: Real-time Updates with Polling

```javascript
// Hook for polling data
export const usePolling = (apiCall, interval = 5000) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Initial fetch
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = await apiCall();
                setData(response.data);
                setError(null);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();

        // Set up polling
        const pollInterval = setInterval(fetchData, interval);

        // Cleanup
        return () => clearInterval(pollInterval);
    }, [apiCall, interval]);

    return { data, loading, error };
};

// Usage in component
function SalesMonitor() {
    const { data: sales, loading } = usePolling(() => saleService.getAll(), 10000);
    
    return (
        <div>
            {loading ? <div>Updating...</div> : null}
            {sales?.map(sale => <div key={sale.id}>{sale.saleNumber}</div>)}
        </div>
    );
}
```

---

## Example 7: File Upload

### Backend Implementation
```java
@PostMapping("/upload")
public ResponseEntity<?> uploadDocument(@RequestParam("file") MultipartFile file) {
    String fileName = documentService.uploadFile(file);
    return ResponseEntity.ok(new FileUploadResponse(fileName));
}
```

### Frontend Implementation
```javascript
const [file, setFile] = useState(null);

const handleFileUpload = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
        const response = await api.post('/documents/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        console.log('File uploaded:', response.data);
        setFile(response.data);
    } catch (error) {
        console.error('Upload failed:', error);
    }
};

return (
    <input 
        type="file" 
        onChange={handleFileUpload}
    />
);
```

---

**Last Updated**: November 2024
