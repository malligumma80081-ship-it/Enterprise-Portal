const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

/**
 * API Service for Frontend-Backend Communication
 * Handles all HTTP requests with proper error handling and JWT authentication
 */

class ApiError extends Error {
    constructor(message, status, details) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.details = details;
    }
}

/**
 * Helper function to handle API responses
 */
async function handleResponse(response) {
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new ApiError(
            errorData.detail || errorData.message || 'Request failed',
            response.status,
            errorData
        );
    }
    return response.json();
}

/**
 * Helper function to get auth headers
 */
function getAuthHeaders(token) {
    return {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
    };
}

export const api = {
    // ============================================
    // AUTHENTICATION ENDPOINTS
    // ============================================

    /**
     * Register a new user
     * @param {Object} userData - User registration data
     * @returns {Promise<Object>} Created user
     */
    register: async (userData) => {
        const response = await fetch(`${API_URL}/users/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });
        return handleResponse(response);
    },

    /**
     * Login with username and password
     * @param {string} username - User's email or username
     * @param {string} password - User's password
     * @returns {Promise<{access_token: string, token_type: string}>}
     */
    login: async (username, password) => {
        const formData = new FormData();
        formData.append('username', username);
        formData.append('password', password);

        const response = await fetch(`${API_URL}/login/access-token`, {
            method: 'POST',
            body: formData,
        });

        return handleResponse(response);
    },

    // ============================================
    // USER ENDPOINTS
    // ============================================

    /**
     * Get current authenticated user
     * @param {string} token - JWT access token
     * @returns {Promise<Object>} User object
     */
    getCurrentUser: async (token) => {
        const response = await fetch(`${API_URL}/users/me`, {
            headers: getAuthHeaders(token)
        });
        return handleResponse(response);
    },

    /**
     * Update current user profile
     * @param {Object} userData - User data to update
     * @param {string} token - JWT access token
     * @returns {Promise<Object>} Updated user object
     */
    updateProfile: async (userData, token) => {
        const response = await fetch(`${API_URL}/users/me`, {
            method: 'PUT',
            headers: getAuthHeaders(token),
            body: JSON.stringify(userData)
        });
        return handleResponse(response);
    },

    // ============================================
    // AI CHAT ENDPOINTS
    // ============================================

    /**
     * Send a message to AI chat
     * @param {string} message - User's message
     * @param {string} token - JWT access token
     * @returns {Promise<{response: string}>}
     */
    chat: async (message, token) => {
        const response = await fetch(`${API_URL}/chat/`, {
            method: 'POST',
            headers: getAuthHeaders(token),
            body: JSON.stringify({ message })
        });
        return handleResponse(response);
    },

    // ============================================
    // TASK ENDPOINTS
    // ============================================

    /**
     * Get all tasks
     * @param {string} token - JWT access token
     * @param {Object} params - Query parameters (skip, limit, etc.)
     * @returns {Promise<Array>} List of tasks
     */
    getTasks: async (token, params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        const url = `${API_URL}/tasks/${queryString ? `?${queryString}` : ''}`;

        const response = await fetch(url, {
            headers: getAuthHeaders(token)
        });
        return handleResponse(response);
    },

    /**
     * Create a new task
     * @param {Object} taskData - Task data
     * @param {string} token - JWT access token
     * @returns {Promise<Object>} Created task
     */
    createTask: async (taskData, token) => {
        const response = await fetch(`${API_URL}/tasks/`, {
            method: 'POST',
            headers: getAuthHeaders(token),
            body: JSON.stringify(taskData)
        });
        return handleResponse(response);
    },

    /**
     * Update a task
     * @param {number} taskId - Task ID
     * @param {Object} taskData - Updated task data
     * @param {string} token - JWT access token
     * @returns {Promise<Object>} Updated task
     */
    updateTask: async (taskId, taskData, token) => {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: 'PUT',
            headers: getAuthHeaders(token),
            body: JSON.stringify(taskData)
        });
        return handleResponse(response);
    },

    /**
     * Delete a task
     * @param {number} taskId - Task ID
     * @param {string} token - JWT access token
     * @returns {Promise<Object>} Deleted task
     */
    deleteTask: async (taskId, token) => {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: 'DELETE',
            headers: getAuthHeaders(token)
        });
        return handleResponse(response);
    },

    // ============================================
    // ANALYTICS ENDPOINTS
    // ============================================

    /**
     * Get analytics data
     * @param {string} token - JWT access token
     * @param {Object} params - Query parameters (start_date, end_date, etc.)
     * @returns {Promise<Object>} Analytics data
     */
    getAnalytics: async (token, params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        const url = `${API_URL}/analytics/${queryString ? `?${queryString}` : ''}`;

        const response = await fetch(url, {
            headers: getAuthHeaders(token)
        });
        return handleResponse(response);
    },

    /**
     * Get dashboard statistics
     * @param {string} token - JWT access token
     * @returns {Promise<Object>} Dashboard stats
     */
    getDashboardStats: async (token) => {
        const response = await fetch(`${API_URL}/analytics/dashboard-stats`, {
            headers: getAuthHeaders(token)
        });
        return handleResponse(response);
    },

    // ============================================
    // DEPARTMENT ENDPOINTS
    // ============================================

    /**
     * Get all departments
     * @param {string} token - JWT access token
     * @returns {Promise<Array>} List of departments
     */
    getDepartments: async (token) => {
        const response = await fetch(`${API_URL}/departments/`, {
            headers: getAuthHeaders(token)
        });
        return handleResponse(response);
    },

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    /**
     * Check API health
     * @returns {Promise<Object>} Health status
     */
    healthCheck: async () => {
        const response = await fetch(`${API_URL.replace('/api/v1', '')}/`);
        return handleResponse(response);
    },

    /**
     * Validate token
     * @param {string} token - JWT access token
     * @returns {Promise<boolean>} True if token is valid
     */
    validateToken: async (token) => {
        try {
            await api.getCurrentUser(token);
            return true;
        } catch (error) {
            return false;
        }
    },

    // Reports
    getReports: async (token) => {
        const response = await fetch(`${API_URL}/reports/`, {
            headers: getAuthHeaders(token)
        });
        return handleResponse(response);
    },

    createReport: async (reportData, token) => {
        const response = await fetch(`${API_URL}/reports/`, {
            method: 'POST',
            headers: {
                ...getAuthHeaders(token),
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(reportData)
        });
        return handleResponse(response);
    }
};

// Export ApiError for custom error handling in components
export { ApiError };
