import { useState, useEffect, useCallback } from 'react';
import { api, ApiError } from '../services/api';

/**
 * Custom hook for managing authentication state
 * Handles token storage, validation, and logout
 */
export const useAuth = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            setLoading(false);
            return;
        }

        try {
            const userData = await api.getCurrentUser(token);
            setUser(userData);
        } catch (err) {
            console.error('Auth check failed:', err);
            localStorage.removeItem('token');
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        setLoading(true);
        setError(null);
        try {
            const data = await api.login(email, password);
            localStorage.setItem('token', data.access_token);
            const userData = await api.getCurrentUser(data.access_token);
            setUser(userData);
            return userData;
        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const logout = useCallback(() => {
        localStorage.removeItem('token');
        setUser(null);
    }, []);

    return { user, loading, error, login, logout, isAuthenticated: !!user };
};

/**
 * Custom hook for fetching data from API
 * Provides loading, error states, and refetch functionality
 */
export const useApiData = (apiFunction, dependencies = []) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem('token');
            const result = await apiFunction(token);
            setData(result);
        } catch (err) {
            setError(err instanceof ApiError ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    }, dependencies);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return { data, loading, error, refetch: fetchData };
};

/**
 * Custom hook for API mutations (POST, PUT, DELETE)
 * Provides loading and error states for mutations
 */
export const useApiMutation = (apiFunction) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const mutate = async (...args) => {
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem('token');
            const result = await apiFunction(...args, token);
            return result;
        } catch (err) {
            const errorMessage = err instanceof ApiError ? err.message : 'An error occurred';
            setError(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { mutate, loading, error };
};

/**
 * Custom hook for chat functionality
 * Manages chat messages and sending messages
 */
export const useChat = () => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "Hello! I'm your Enterprise Assistant. How can I help you today?",
            sender: 'bot',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);
    const [isTyping, setIsTyping] = useState(false);

    const sendMessage = async (text) => {
        // Add user message
        const userMsg = {
            id: Date.now(),
            text,
            sender: 'user',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, userMsg]);

        // Show typing indicator
        setIsTyping(true);

        try {
            const token = localStorage.getItem('token');
            const data = await api.chat(text, token);

            // Add bot response
            const botMsg = {
                id: Date.now() + 1,
                text: data.response,
                sender: 'bot',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, botMsg]);
        } catch (err) {
            // Add error message
            const errorMsg = {
                id: Date.now() + 1,
                text: "I'm having trouble connecting. Please try again later.",
                sender: 'bot',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsTyping(false);
        }
    };

    const clearMessages = () => {
        setMessages([
            {
                id: 1,
                text: "Hello! I'm your Enterprise Assistant. How can I help you today?",
                sender: 'bot',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
        ]);
    };

    return { messages, isTyping, sendMessage, clearMessages };
};

/**
 * Custom hook for tasks management
 * Provides all task CRUD operations with state management
 */
export const useTasks = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchTasks = useCallback(async (params = {}) => {
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem('token');
            const data = await api.getTasks(token, params);
            setTasks(data);
        } catch (err) {
            setError(err instanceof ApiError ? err.message : 'Failed to fetch tasks');
        } finally {
            setLoading(false);
        }
    }, []);

    const createTask = async (taskData) => {
        try {
            const token = localStorage.getItem('token');
            const newTask = await api.createTask(taskData, token);
            setTasks(prev => [...prev, newTask]);
            return newTask;
        } catch (err) {
            throw err;
        }
    };

    const updateTask = async (taskId, taskData) => {
        try {
            const token = localStorage.getItem('token');
            const updated = await api.updateTask(taskId, taskData, token);
            setTasks(prev => prev.map(t => t.id === taskId ? updated : t));
            return updated;
        } catch (err) {
            throw err;
        }
    };

    const deleteTask = async (taskId) => {
        try {
            const token = localStorage.getItem('token');
            await api.deleteTask(taskId, token);
            setTasks(prev => prev.filter(t => t.id !== taskId));
        } catch (err) {
            throw err;
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    return {
        tasks,
        loading,
        error,
        refetch: fetchTasks,
        createTask,
        updateTask,
        deleteTask
    };
};

/**
 * Custom hook for analytics data
 * Fetches and manages dashboard statistics
 */
export const useAnalytics = (params = {}) => {
    const { data, loading, error, refetch } = useApiData(
        (token) => api.getDashboardStats(token),
        [JSON.stringify(params)]
    );

    return { stats: data, loading, error, refetch };
};
