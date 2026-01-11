# Enterprise Application

This repository contains the full source code for the Enterprise Application, divided into frontend and backend.

## Project Structure

- **frontend/**: React + Vite application
- **backend/**: FastAPI + Python application

## Getting Started

### Backend
1. Navigate to `backend/`
2. Install dependencies: `pip install -r requirements.txt`
3. Run authentication db migrations: `alembic upgrade head`
4. Seed database: `python seed_users.py`
5. Start server: `uvicorn app.main:app --reload`

### Frontend
1. Navigate to `frontend/`
2. Install dependencies: `npm install`
3. Start dev server: `npm run dev`

---

# API Connections - Summary

## 📋 Overview

Your React frontend is now fully connected to the FastAPI backend with comprehensive API service, custom hooks, and documentation.

---

## ✅ What Was Fixed and Created

### 1. **Fixed Issues**
- ✅ Removed broken code in `AIChatBox.jsx` (lines 62-66)
- ✅ Cleaned up dangling return statements after try-catch block

### 2. **Enhanced API Service** (`src/services/api.js`)
- ✅ Added custom `ApiError` class for better error handling
- ✅ Added helper functions (`handleResponse`, `getAuthHeaders`)
- ✅ Comprehensive JSDoc documentation
- ✅ All CRUD operations for tasks
- ✅ Analytics endpoints
- ✅ Department endpoints
- ✅ Utility functions (healthCheck, validateToken)

### 3. **Created Custom Hooks** (`src/hooks/useApi.js`)
- ✅ `useAuth` - Authentication management
- ✅ `useApiData` - Generic data fetching
- ✅ `useApiMutation` - For POST/PUT/DELETE operations
- ✅ `useChat` - AI chat message management
- ✅ `useTasks` - Complete task CRUD with state
- ✅ `useAnalytics` - Dashboard statistics

### 4. **Created Documentation**
- ✅ `API_CONNECTIONS.md` - Comprehensive guide (500+ lines)
- ✅ `API_QUICK_REFERENCE.md` - Quick reference with examples
- ✅ `API_ARCHITECTURE.md` - Visual architecture diagrams

### 5. **Created Example Component**
- ✅ `AIChatBoxRefactored.jsx` - Clean example using hooks

---

## 📁 New File Structure

```
hack_frontend/
├── src/
│   ├── services/
│   │   └── api.js                      ✨ Enhanced with full API coverage
│   ├── hooks/
│   │   └── useApi.js                   ✨ NEW - Custom React hooks
│   ├── components/
│   │   ├── AIChatBox.jsx               ✅ Fixed broken code
│   │   └── AIChatBoxRefactored.jsx     ✨ NEW - Example using hooks
│   └── pages/
│       ├── LoginPage.jsx               ✅ Already using API
│       └── UserDashboard.jsx           ✅ Already using API
├── API_CONNECTIONS.md                  ✨ NEW - Full documentation
├── API_QUICK_REFERENCE.md              ✨ NEW - Quick reference
├── API_ARCHITECTURE.md                 ✨ NEW - Architecture diagrams
└── README.md
```

---

## 🚀 How to Use

### Option 1: Direct API Calls (Simple)

```javascript
import { api } from './services/api';

// Login
const data = await api.login('user@example.com', 'password');
localStorage.setItem('token', data.access_token);

// Get data
const token = localStorage.getItem('token');
const tasks = await api.getTasks(token);
```

### Option 2: Custom Hooks (Recommended)

```javascript
import { useAuth, useTasks, useChat } from './hooks/useApi';

function Dashboard() {
    const { user, logout } = useAuth();
    const { tasks, createTask, updateTask } = useTasks();
    const { messages, sendMessage } = useChat();

    // All state management is handled automatically!
}
```

---

## 🔗 Available API Endpoints

### Authentication
- `POST /api/v1/login/access-token` - Login

### Users
- `GET /api/v1/users/me` - Get current user
- `PUT /api/v1/users/me` - Update profile

### Tasks
- `GET /api/v1/tasks/` - List tasks
- `POST /api/v1/tasks/` - Create task
- `PUT /api/v1/tasks/{id}` - Update task
- `DELETE /api/v1/tasks/{id}` - Delete task

### Analytics
- `GET /api/v1/analytics/` - Get analytics
- `GET /api/v1/analytics/dashboard-stats` - Dashboard stats

### Departments
- `GET /api/v1/departments/` - List departments

### AI Chat
- `POST /api/v1/chat/` - Send message

---

## 🎯 Quick Start

### 1. Start Backend
```bash
cd backend
uvicorn app.main:app --reload
```

### 2. Start Frontend
```bash
npm run dev
```

### 3. Test API Connection
```bash
# In browser console:
const data = await api.login('user@example.com', 'securepassword123');
console.log(data);
```

---

## 🔐 Authentication Flow

```
1. User logs in → api.login()
2. Backend returns JWT token
3. Store token in localStorage
4. All requests include: Authorization: Bearer {token}
5. Backend validates token for each request
```

---

## 📚 Documentation Files

1. **`API_CONNECTIONS.md`**
   - Complete API reference
   - React integration examples
   - Security best practices
   - Troubleshooting guide

2. **`API_QUICK_REFERENCE.md`**
   - Code snippets for common tasks
   - Hook usage examples
   - Error handling patterns

3. **`API_ARCHITECTURE.md`**
   - Visual architecture diagrams
   - Data flow examples
   - Request/response formats

---

## 🛠️ Available Custom Hooks

### `useAuth()`
Returns: `{ user, loading, error, login, logout, isAuthenticated }`

```javascript
const { user, isAuthenticated, login, logout } = useAuth();
```

### `useApiData(apiFunction, dependencies)`
Returns: `{ data, loading, error, refetch }`

```javascript
const { data, loading, error, refetch } = useApiData(
    (token) => api.getDashboardStats(token)
);
```

### `useApiMutation(apiFunction)`
Returns: `{ mutate, loading, error }`

```javascript
const { mutate, loading } = useApiMutation(api.createTask);
await mutate({ title: 'New Task' });
```

### `useChat()`
Returns: `{ messages, isTyping, sendMessage, clearMessages }`

```javascript
const { messages, sendMessage } = useChat();
await sendMessage('Hello AI');
```

### `useTasks()`
Returns: `{ tasks, loading, error, refetch, createTask, updateTask, deleteTask }`

```javascript
const { tasks, createTask, updateTask } = useTasks();
```

### `useAnalytics(params)`
Returns: `{ stats, loading, error, refetch }`

```javascript
const { stats, loading } = useAnalytics();
```

---

## ✨ Key Features

### 1. Error Handling
- Custom `ApiError` class
- Automatic error parsing
- Status code handling
- User-friendly error messages

### 2. Type Safety
- JSDoc comments throughout
- Clear parameter documentation
- Return type documentation

### 3. State Management
- Automatic loading states
- Automatic error states
- Built-in retry/refetch
- Optimistic updates

### 4. Security
- JWT token management
- Automatic token validation
- Secure header injection
- Token expiry handling

---

## 🧪 Testing Your Setup

### Test 1: Backend Health
```bash
curl http://localhost:8000/
```
Expected: `{"message": "Welcome to Enterprise Python Service"}`

### Test 2: API Docs
Visit: `http://localhost:8000/docs`

### Test 3: Login
```javascript
const data = await api.login('user@example.com', 'password');
console.log(data.access_token);
```

### Test 4: Authenticated Request
```javascript
const token = localStorage.getItem('token');
const user = await api.getCurrentUser(token);
console.log(user);
```

---

## 🐛 Common Issues & Solutions

### Issue: CORS Error
**Solution**: Ensure backend `.env` has:
```
BACKEND_CORS_ORIGINS=["http://localhost:5173"]
```

### Issue: 401 Unauthorized
**Solution**: Check token is stored:
```javascript
console.log(localStorage.getItem('token'));
```

### Issue: Network Request Failed
**Solution**: Ensure backend is running:
```bash
curl http://localhost:8000/
```

---

## 📊 What's Next?

### Recommended Enhancements

1. **Add Request Caching**
   - Use React Query or SWR
   - Cache frequently accessed data
   - Reduce API calls

2. **Add Loading Indicators**
   - Global loading state
   - Skeleton screens
   - Progress bars

3. **Add Token Refresh**
   - Automatic token renewal
   - Refresh before expiry
   - Seamless user experience

4. **Add WebSocket Support**
   - Real-time notifications
   - Live updates
   - Chat improvements

5. **Add Error Boundary**
   - Catch React errors
   - Fallback UI
   - Error reporting

6. **Add API Monitoring**
   - Track API performance
   - Log errors
   - Analytics

---

## 📖 Usage Examples

### Example 1: Login Page
```javascript
import { useAuth } from './hooks/useApi';

function LoginPage() {
    const { login, loading, error } = useAuth();

    const handleSubmit = async (email, password) => {
        await login(email, password);
        // Automatically redirected when authenticated
    };
}
```

### Example 2: Dashboard
```javascript
import { useAnalytics } from './hooks/useApi';

function Dashboard() {
    const { stats, loading, error } = useAnalytics();

    if (loading) return <Loading />;
    if (error) return <Error message={error} />;

    return <StatsDisplay stats={stats} />;
}
```

### Example 3: Task Manager
```javascript
import { useTasks } from './hooks/useApi';

function TaskManager() {
    const { tasks, createTask, updateTask, deleteTask } = useTasks();

    return (
        <TaskList 
            tasks={tasks}
            onCreate={createTask}
            onUpdate={updateTask}
            onDelete={deleteTask}
        />
    );
}
```

---

## 🎓 Learning Resources

- Read `API_CONNECTIONS.md` for comprehensive guide
- Check `API_QUICK_REFERENCE.md` for quick examples
- View `API_ARCHITECTURE.md` for system understanding
- Explore `src/hooks/useApi.js` for implementation details
- Review `src/services/api.js` for all available endpoints

---

## 📞 Support

If you encounter issues:

1. Check documentation files
2. Verify backend is running (`http://localhost:8000/docs`)
3. Check browser console for errors
4. Verify token in localStorage
5. Test endpoints in Swagger UI

---

## ✅ Checklist

- [x] Enhanced API service with all endpoints
- [x] Created custom React hooks
- [x] Fixed broken code in AIChatBox
- [x] Created comprehensive documentation
- [x] Created quick reference guide
- [x] Created architecture diagrams
- [x] Created example component
- [x] Added error handling
- [x] Added JSDoc documentation
- [x] Added utility functions

---

# API Connections - Quick Reference

## 🚀 Quick Start Guide

### 1. Basic API Call (Using API Service Directly)

```javascript
import { api } from './services/api';

// Login
const loginData = await api.login('user@example.com', 'password123');
localStorage.setItem('token', loginData.access_token);

// Get user data
const token = localStorage.getItem('token');
const user = await api.getCurrentUser(token);

// Send chat message
const response = await api.chat('Hello AI', token);
```

---

## 🎣 Using Custom Hooks (Recommended)

### Authentication Hook

```javascript
import { useAuth } from './hooks/useApi';

function App() {
    const { user, loading, login, logout, isAuthenticated } = useAuth();

    const handleLogin = async (email, password) => {
        try {
            await login(email, password);
            // User is now logged in
        } catch (error) {
            console.error('Login failed:', error);
        }
    };

    if (loading) return <div>Loading...</div>;
    if (!isAuthenticated) return <LoginPage onLogin={handleLogin} />;

    return <Dashboard user={user} onLogout={logout} />;
}
```

### Fetch Data Hook

```javascript
import { useApiData } from './hooks/useApi';
import { api } from './services/api';

function DashboardStats() {
    const { data: stats, loading, error, refetch } = useApiData(
        (token) => api.getDashboardStats(token)
    );

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            <h2>Statistics</h2>
            <p>Total Tasks: {stats.total_tasks}</p>
            <button onClick={refetch}>Refresh</button>
        </div>
    );
}
```

### Tasks Management Hook

```javascript
import { useTasks } from './hooks/useApi';

function TaskList() {
    const { tasks, loading, createTask, updateTask, deleteTask } = useTasks();

    const handleCreate = async () => {
        await createTask({
            title: 'New Task',
            description: 'Task description',
            priority: 'high'
        });
    };

    const handleUpdate = async (taskId) => {
        await updateTask(taskId, { status: 'completed' });
    };

    const handleDelete = async (taskId) => {
        await deleteTask(taskId);
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            {tasks.map(task => (
                <div key={task.id}>
                    <h3>{task.title}</h3>
                    <button onClick={() => handleUpdate(task.id)}>Complete</button>
                    <button onClick={() => handleDelete(task.id)}>Delete</button>
                </div>
            ))}
            <button onClick={handleCreate}>Add Task</button>
        </div>
    );
}
```

### Chat Hook

```javascript
import { useChat } from './hooks/useApi';

function ChatBox() {
    const { messages, isTyping, sendMessage } = useChat();
    const [input, setInput] = useState('');

    const handleSend = async () => {
        await sendMessage(input);
        setInput('');
    };

    return (
        <div>
            <div className="messages">
                {messages.map(msg => (
                    <div key={msg.id} className={msg.sender}>
                        {msg.text}
                    </div>
                ))}
                {isTyping && <div>AI is typing...</div>}
            </div>
            <input value={input} onChange={e => setInput(e.target.value)} />
            <button onClick={handleSend}>Send</button>
        </div>
    );
}
```

### API Mutation Hook

```javascript
import { useApiMutation } from './hooks/useApi';
import { api } from './services/api';

function UpdateProfile() {
    const { mutate: updateProfile, loading, error } = useApiMutation(
        (userData, token) => api.updateProfile(userData, token)
    );

    const handleUpdate = async () => {
        try {
            await updateProfile({ full_name: 'John Doe' });
            alert('Profile updated!');
        } catch (err) {
            console.error('Update failed:', err);
        }
    };

    return (
        <button onClick={handleUpdate} disabled={loading}>
            {loading ? 'Updating...' : 'Update Profile'}
        </button>
    );
}
```

---

## 🔐 Protected Routes Example

```javascript
import { Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useApi';

function ProtectedRoute({ children }) {
    const { isAuthenticated, loading } = useAuth();

    if (loading) return <div>Loading...</div>;
    if (!isAuthenticated) return <Navigate to="/login" replace />;

    return children;
}

// Usage in routes
<Route path="/dashboard" element={
    <ProtectedRoute>
        <Dashboard />
    </ProtectedRoute>
} />
```

---

## 🛠️ All Available API Endpoints

### Authentication
- `api.login(email, password)` - Login user
- `api.validateToken(token)` - Validate JWT token

### Users
- `api.getCurrentUser(token)` - Get current user info
- `api.updateProfile(userData, token)` - Update user profile

### Tasks
- `api.getTasks(token, params)` - Get all tasks
- `api.createTask(taskData, token)` - Create new task
- `api.updateTask(taskId, taskData, token)` - Update task
- `api.deleteTask(taskId, token)` - Delete task

### Analytics
- `api.getAnalytics(token, params)` - Get analytics data
- `api.getDashboardStats(token)` - Get dashboard statistics

### Departments
- `api.getDepartments(token)` - Get all departments

### AI Chat
- `api.chat(message, token)` - Send message to AI

### Utility
- `api.healthCheck()` - Check API health

---

## 🔧 Error Handling Patterns

### Pattern 1: Try-Catch
```javascript
try {
    const data = await api.login(email, password);
    // Success
} catch (error) {
    if (error.status === 401) {
        alert('Invalid credentials');
    } else if (error.status === 429) {
        alert('Too many requests');
    } else {
        alert('An error occurred');
    }
}
```

### Pattern 2: Error State
```javascript
const [error, setError] = useState(null);

const handleAction = async () => {
    setError(null);
    try {
        await api.someAction(token);
    } catch (err) {
        setError(err.message);
    }
};

return error && <div className="error">{error}</div>;
```

### Pattern 3: Using Hooks
```javascript
const { data, loading, error } = useApiData(
    (token) => api.getSomeData(token)
);

if (error) return <ErrorComponent message={error} />;
```

---

## 📝 Environment Setup

### 1. Create `.env` file
```env
VITE_API_URL=http://localhost:8000/api/v1
```

### 2. Update `api.js`
```javascript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';
```

### 3. Start backend
```bash
cd backend
uvicorn app.main:app --reload
```

### 4. Start frontend
```bash
npm run dev
```

---

## ✅ Testing Checklist

- [ ] Backend is running on port 8000
- [ ] Frontend is running on port 5173
- [ ] CORS is properly configured
- [ ] Can access http://localhost:8000/docs
- [ ] Can login and receive JWT token
- [ ] Token is stored in localStorage
- [ ] Authenticated endpoints work with token
- [ ] Error handling works correctly
- [ ] Chat functionality works
- [ ] Task CRUD operations work

---

## 🐛 Common Issues

### Issue: "Network request failed"
**Fix**: Ensure backend is running: `curl http://localhost:8000/`

### Issue: "CORS error"
**Fix**: Check `BACKEND_CORS_ORIGINS` in backend `.env`

### Issue: "401 Unauthorized"
**Fix**: Check token in localStorage: `localStorage.getItem('token')`

### Issue: "429 Too Many Requests"
**Fix**: Wait or disable rate limiting in development

---

## 📚 File Structure

```
src/
├── services/
│   └── api.js              # Main API service
├── hooks/
│   └── useApi.js           # Custom React hooks
├── components/
│   ├── AIChatBox.jsx       # Original chat component
│   └── AIChatBoxRefactored.jsx  # Using hooks
└── pages/
    ├── LoginPage.jsx       # Login page
    └── UserDashboard.jsx   # Dashboard
```

---

# API Connections Guide

## 🔗 Overview

This document outlines the complete API connection architecture between the React frontend and FastAPI backend.

---

## 📡 Connection Configuration

### Backend (FastAPI)
- **Base URL**: `http://localhost:8000`
- **API Version**: `/api/v1`
- **Full API URL**: `http://localhost:8000/api/v1`
- **CORS**: Enabled for frontend origins
- **Authentication**: JWT Bearer Token

### Frontend (React + Vite)
- **Dev Server**: `http://localhost:5173` (default Vite port)
- **API Service**: `src/services/api.js`
- **Token Storage**: `localStorage` (key: `token`)

---

## 🔐 Authentication Flow

### 1. Login Process
```javascript
import { api } from './services/api';

// User logs in
const data = await api.login('user@example.com', 'password123');

// Store token
localStorage.setItem('token', data.access_token);

// Token format: { access_token: "eyJ...", token_type: "bearer" }
```

### 2. Authenticated Requests
```javascript
// Get token from storage
const token = localStorage.getItem('token');

// Make authenticated request
const user = await api.getCurrentUser(token);
```

### 3. Token Validation
```javascript
// Check if token is still valid
const isValid = await api.validateToken(token);

if (!isValid) {
    // Redirect to login
    localStorage.removeItem('token');
    window.location.href = '/login';
}
```

---

## 📋 Available API Endpoints

### Authentication Endpoints

#### Login
```javascript
// POST /api/v1/login/access-token
const result = await api.login(username, password);
// Returns: { access_token: string, token_type: string }
```

---

### User Endpoints

#### Get Current User
```javascript
// GET /api/v1/users/me
const user = await api.getCurrentUser(token);
// Returns: { id, email, full_name, role, department_id, ... }
```

#### Update Profile
```javascript
// PUT /api/v1/users/me
const updatedUser = await api.updateProfile({
    full_name: "John Doe",
    email: "john@example.com"
}, token);
```

---

### Task Endpoints

#### Get All Tasks
```javascript
// GET /api/v1/tasks/?skip=0&limit=100
const tasks = await api.getTasks(token, { skip: 0, limit: 100 });
// Returns: Array of task objects
```

#### Create Task
```javascript
// POST /api/v1/tasks/
const newTask = await api.createTask({
    title: "Complete Project",
    description: "Finish the API integration",
    priority: "high",
    status: "pending"
}, token);
```

#### Update Task
```javascript
// PUT /api/v1/tasks/{task_id}
const updated = await api.updateTask(taskId, {
    status: "completed"
}, token);
```

#### Delete Task
```javascript
// DELETE /api/v1/tasks/{task_id}
const deleted = await api.deleteTask(taskId, token);
```

---

### AI Chat Endpoints

#### Send Message
```javascript
// POST /api/v1/chat/
const response = await api.chat("What are my pending tasks?", token);
// Returns: { response: "You have 3 pending tasks..." }
```

**Example Usage in Component:**
```javascript
const handleChat = async (message) => {
    try {
        const token = localStorage.getItem('token');
        const data = await api.chat(message, token);
        console.log(data.response);
    } catch (error) {
        console.error('Chat error:', error.message);
    }
};
```

---

### Analytics Endpoints

#### Get Analytics Data
```javascript
// GET /api/v1/analytics/?start_date=2024-01-01&end_date=2024-12-31
const analytics = await api.getAnalytics(token, {
    start_date: '2024-01-01',
    end_date: '2024-12-31'
});
```

#### Get Dashboard Statistics
```javascript
// GET /api/v1/analytics/dashboard-stats
const stats = await api.getDashboardStats(token);
// Returns: { total_tasks, completed_tasks, revenue, ... }
```

---

### Department Endpoints

#### Get All Departments
```javascript
// GET /api/v1/departments/
const departments = await api.getDepartments(token);
// Returns: Array of department objects
```

---

## 🛠️ Error Handling

### ApiError Class
The API service includes a custom `ApiError` class for better error handling:

```javascript
import { api, ApiError } from './services/api';

try {
    const data = await api.login(email, password);
} catch (error) {
    if (error instanceof ApiError) {
        // API-specific error
        console.log('Status:', error.status);      // HTTP status code
        console.log('Message:', error.message);    // Error message
        console.log('Details:', error.details);    // Additional error details
        
        // Handle specific errors
        if (error.status === 401) {
            alert('Invalid credentials');
        } else if (error.status === 429) {
            alert('Too many requests, please try again later');
        }
    } else {
        // Network or other error
        console.error('Network error:', error);
    }
}
```

### Common Error Status Codes
- **400** - Bad Request (validation error)
- **401** - Unauthorized (invalid token or credentials)
- **403** - Forbidden (insufficient permissions)
- **404** - Not Found
- **422** - Unprocessable Entity (validation error)
- **429** - Too Many Requests (rate limit exceeded)
- **500** - Internal Server Error

---

## 🔄 React Component Integration Examples

### Login Component
```javascript
import { useState } from 'react';
import { api } from '../services/api';

function LoginPage({ onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        try {
            const data = await api.login(email, password);
            localStorage.setItem('token', data.access_token);
            
            // Get user info
            const user = await api.getCurrentUser(data.access_token);
            onLogin(user);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {error && <div className="error">{error}</div>}
            {/* Form fields... */}
        </form>
    );
}
```

### Dashboard with Data Fetching
```javascript
import { useState, useEffect } from 'react';
import { api } from '../services/api';

function Dashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const token = localStorage.getItem('token');
            const data = await api.getDashboardStats(token);
            setStats(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            <h1>Dashboard Statistics</h1>
            {/* Render stats... */}
        </div>
    );
}
```

### Task Management Component
```javascript
import { useState } from 'react';
import { api } from '../services/api';

function TaskManager() {
    const [tasks, setTasks] = useState([]);

    const createTask = async (taskData) => {
        const token = localStorage.getItem('token');
        const newTask = await api.createTask(taskData, token);
        setTasks([...tasks, newTask]);
    };

    const updateTaskStatus = async (taskId, status) => {
        const token = localStorage.getItem('token');
        const updated = await api.updateTask(taskId, { status }, token);
        setTasks(tasks.map(t => t.id === taskId ? updated : t));
    };

    const deleteTask = async (taskId) => {
        const token = localStorage.getItem('token');
        await api.deleteTask(taskId, token);
        setTasks(tasks.filter(t => t.id !== taskId));
    };

    return (
        <div>
            {/* Task list and management UI... */}
        </div>
    );
}
```

---

## 🚀 Starting the Application

### 1. Start Backend
```bash
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at: `http://localhost:8000`
API docs (Swagger): `http://localhost:8000/docs`

### 2. Start Frontend
```bash
npm run dev
```

Frontend will be available at: `http://localhost:5173`

---

## 🔒 Security Best Practices

### 1. Token Security
```javascript
// ✅ DO: Store token securely
localStorage.setItem('token', token);

// ❌ DON'T: Expose token in URL or console
console.log(token); // Remove in production
```

### 2. Automatic Token Expiry Handling
```javascript
// Create axios interceptor or custom hook
const useAuth = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                setIsAuthenticated(false);
                return;
            }

            const isValid = await api.validateToken(token);
            if (!isValid) {
                localStorage.removeItem('token');
                window.location.href = '/login';
            }
            setIsAuthenticated(isValid);
        };

        checkAuth();
    }, []);

    return { isAuthenticated };
};
```

### 3. Protected Routes
```javascript
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
    const token = localStorage.getItem('token');
    
    if (!token) {
        return <Navigate to="/login" replace />;
    }
    
    return children;
}

// Usage in App.jsx
<Route path="/dashboard" element={
    <ProtectedRoute>
        <Dashboard />
    </ProtectedRoute>
} />
```

---

## 🧪 Testing API Connections

### Using Browser Console
```javascript
// Test login
const data = await api.login('user@example.com', 'password123');
console.log(data);

// Test authenticated endpoint
const token = localStorage.getItem('token');
const user = await api.getCurrentUser(token);
console.log(user);

// Test chat
const chatResponse = await api.chat('Hello AI', token);
console.log(chatResponse);
```

### Using Swagger UI
Visit `http://localhost:8000/docs` to test all API endpoints interactively.

---

## 📝 Environment Variables

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8000/api/v1
```

### Backend (.env)
```env
PROJECT_NAME=Enterprise Python Service
API_V1_STR=/api/v1
BACKEND_CORS_ORIGINS=["http://localhost:5173"]
SECRET_KEY=your-secret-key-here
```

### Using Environment Variables in Frontend
```javascript
// Update api.js
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';
```

---

## 🐛 Common Issues & Solutions

### Issue: CORS Errors
**Solution**: Ensure backend CORS settings include frontend origin:
```python
# backend/app/main.py
BACKEND_CORS_ORIGINS=["http://localhost:5173"]
```

### Issue: 401 Unauthorized
**Solution**: Check if token is valid and properly formatted:
```javascript
const token = localStorage.getItem('token');
console.log('Token:', token); // Should not be null
```

### Issue: Network Request Failed
**Solution**: Ensure backend is running on correct port:
```bash
# Check if backend is running
curl http://localhost:8000/
```

### Issue: Rate Limiting (429)
**Solution**: Backend uses Redis for rate limiting. Start Redis or disable rate limiting in development.

---

## 📊 API Response Formats

### Success Response
```json
{
    "id": 1,
    "email": "user@example.com",
    "full_name": "John Doe",
    "role": "admin",
    "is_active": true
}
```

### Error Response
```json
{
    "detail": "Could not validate credentials"
}
```

### Validation Error Response
```json
{
    "detail": [
        {
            "loc": ["body", "email"],
            "msg": "field required",
            "type": "value_error.missing"
        }
    ]
}
```

---

## 🎯 Next Steps

1. **Implement Token Refresh**: Add automatic token refresh logic
2. **Add Request Caching**: Cache frequently accessed data (React Query, SWR)
3. **Implement WebSockets**: For real-time notifications
4. **Add Loading States**: Show loading indicators during API calls
5. **Error Boundary**: Add React error boundaries for better error handling
6. **Monitoring**: Add API call monitoring and analytics

---

## 📚 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [JWT Introduction](https://jwt.io/introduction)
- [Fetch API Reference](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

---

# API Connection Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React)                             │
│                     http://localhost:5173                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                     UI Components                            │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │   │
│  │  │  LoginPage   │  │  Dashboard   │  │  AIChatBox   │      │   │
│  │  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘      │   │
│  │         │                  │                  │              │   │
│  └─────────┼──────────────────┼──────────────────┼──────────────┘   │
│            │                  │                  │                   │
│  ┌─────────┼──────────────────┼──────────────────┼──────────────┐   │
│  │         ▼                  ▼                  ▼              │   │
│  │                   Custom Hooks                               │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │   │
│  │  │ useAuth  │  │ useTasks │  │ useChat  │  │useApiData│   │   │
│  │  └─────┬────┘  └─────┬────┘  └─────┬────┘  └─────┬────┘   │   │
│  │        │             │             │             │          │   │
│  └────────┼─────────────┼─────────────┼─────────────┼──────────┘   │
│           │             │             │             │               │
│  ┌────────┼─────────────┼─────────────┼─────────────┼──────────┐   │
│  │        ▼             ▼             ▼             ▼          │   │
│  │                   API Service (api.js)                      │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │   │
│  │  │  login() │  │getTasks()│  │  chat()  │  │getDepts()│  │   │
│  │  └─────┬────┘  └─────┬────┘  └─────┬────┘  └─────┬────┘  │   │
│  │        │             │             │             │         │   │
│  └────────┼─────────────┼─────────────┼─────────────┼─────────┘   │
│           │             │             │             │              │
│  ┌────────┼─────────────┼─────────────┼─────────────┼─────────┐   │
│  │        ▼             ▼             ▼             ▼         │   │
│  │                 Fetch API (Browser)                        │   │
│  │            + JWT Token in Authorization Header            │   │
│  └────────────────────────────┬───────────────────────────────┘   │
│                               │                                    │
└───────────────────────────────┼────────────────────────────────────┘
                                │
                                │ HTTP/HTTPS
                                │ CORS Enabled
                                │
┌───────────────────────────────┼────────────────────────────────────┐
│                               ▼                                    │
│  ┌────────────────────────────────────────────────────────────┐   │
│  │                    FastAPI Middleware                       │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │   │
│  │  │   CORS   │  │   Auth   │  │RateLimiter│ │  Logger  │  │   │
│  │  └─────┬────┘  └─────┬────┘  └─────┬────┘  └─────┬────┘  │   │
│  │        │             │             │             │         │   │
│  └────────┼─────────────┼─────────────┼─────────────┼─────────┘   │
│           │             │             │             │              │
│  ┌────────┼─────────────┼─────────────┼─────────────┼─────────┐   │
│  │        ▼             ▼             ▼             ▼         │   │
│  │                   API Router (/api/v1)                     │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │   │
│  │  │  /login  │  │  /users  │  │  /tasks  │  │  /chat   │  │   │
│  │  │ /access- │  │   /me    │  │   CRUD   │  │    AI    │  │   │
│  │  │  token   │  │          │  │          │  │          │  │   │
│  │  └─────┬────┘  └─────┬────┘  └─────┬────┘  └─────┬────┘  │   │
│  │        │             │             │             │         │   │
│  └────────┼─────────────┼─────────────┼─────────────┼─────────┘   │
│           │             │             │             │              │
│  ┌────────┼─────────────┼─────────────┼─────────────┼─────────┐   │
│  │        ▼             ▼             ▼             ▼         │   │
│  │                   Service Layer                            │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │   │
│  │  │   Auth   │  │   User   │  │   Task   │  │    AI    │  │   │
│  │  │ Service  │  │ Service  │  │ Service  │  │ Service  │  │   │
│  │  └─────┬────┘  └─────┬────┘  └─────┬────┘  └─────┬────┘  │   │
│  │        │             │             │             │         │   │
│  └────────┼─────────────┼─────────────┼─────────────┼─────────┘   │
│           │             │             │             │              │
│  ┌────────┼─────────────┼─────────────┼─────────────┼─────────┐   │
│  │        ▼             ▼             ▼             ▼         │   │
│  │                SQLAlchemy ORM Layer                        │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │   │
│  │  │   User   │  │   Task   │  │Department│  │   Role   │  │   │
│  │  │  Model   │  │  Model   │  │  Model   │  │  Model   │  │   │
│  │  └─────┬────┘  └─────┬────┘  └─────┬────┘  └─────┬────┘  │   │
│  │        │             │             │             │         │   │
│  └────────┼─────────────┼─────────────┼─────────────┼─────────┘   │
│           │             │             │             │              │
│           └─────────────┴─────────────┴─────────────┘              │
│                               │                                    │
│  ┌────────────────────────────▼───────────────────────────────┐   │
│  │                    Database Layer                           │   │
│  │                  PostgreSQL / MySQL                         │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │   │
│  │  │  users   │  │  tasks   │  │departments│ │  roles   │  │   │
│  │  │  table   │  │  table   │  │  table   │  │  table   │  │   │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │   │
│  └─────────────────────────────────────────────────────────────   │
│                                                                    │
│         BACKEND (FastAPI + SQLAlchemy)                             │
│              http://localhost:8000                                 │
└────────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────────┐
│                      External Services                              │
├────────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐         ┌──────────────┐                        │
│  │    Redis     │         │   AI API     │                        │
│  │ Rate Limiting│         │  (Optional)  │                        │
│  │   Caching    │         │   OpenAI     │                        │
│  └──────────────┘         └──────────────┘                        │
└────────────────────────────────────────────────────────────────────┘
```

## Data Flow Example: User Login

```
1. User enters credentials in LoginPage
        │
        ▼
2. LoginPage calls useAuth.login(email, password)
        │
        ▼
3. useAuth hook calls api.login(email, password)
        │
        ▼
4. api.login() sends POST to /api/v1/login/access-token
        │
        ▼
5. FastAPI receives request → CORS middleware → Auth endpoint
        │
        ▼
6. Auth service validates credentials against database
        │
        ▼
7. If valid: Generate JWT token
        │
        ▼
8. Return { access_token: "eyJ...", token_type: "bearer" }
        │
        ▼
9. useAuth stores token in localStorage
        │
        ▼
10. useAuth calls api.getCurrentUser(token)
        │
        ▼
11. Backend validates token and returns user data
        │
        ▼
12. useAuth sets user state
        │
        ▼
13. LoginPage redirects to Dashboard
```

## Data Flow Example: AI Chat

```
1. User types message and clicks send
        │
        ▼
2. AIChatBox calls useChat.sendMessage(text)
        │
        ▼
3. useChat adds user message to messages array
        │
        ▼
4. useChat calls api.chat(text, token)
        │
        ▼
5. api.chat() sends POST to /api/v1/chat/
        │  Headers: { Authorization: "Bearer eyJ..." }
        │
        ▼
6. FastAPI Auth middleware validates JWT
        │
        ▼
7. Chat endpoint receives message
        │
        ▼
8. AI service processes message (GPT/Custom AI)
        │
        ▼
9. Return { response: "AI response text" }
        │
        ▼
10. useChat adds AI response to messages array
        │
        ▼
11. AIChatBox displays new message
```

## Authentication Header Format

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
               ^^^^^^ ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
               Type   JWT Token (base64 encoded)
```

## JWT Token Structure

```json
{
  "header": {
    "alg": "HS256",
    "typ": "JWT"
  },
  "payload": {
    "sub": "user@example.com",
    "exp": 1735689600,
    "iat": 1735603200
  },
  "signature": "..."
}
```

## API Response Formats

### Success Response
```json
{
  "id": 1,
  "email": "user@example.com",
  "full_name": "John Doe",
  "role": "admin"
}
```

### Error Response
```json
{
  "detail": "Could not validate credentials"
}
```

### Validation Error
```json
{
  "detail": [
    {
      "loc": ["body", "email"],
      "msg": "field required",
      "type": "value_error.missing"
    }
  ]
}
```
