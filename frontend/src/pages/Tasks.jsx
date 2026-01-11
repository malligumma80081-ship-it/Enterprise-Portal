import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckSquare, Plus, Search, Edit2, Trash2, Clock, User, X, Save, AlertCircle } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { api } from '../services/api';

const Tasks = ({ user, onLogout }) => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [formData, setFormData] = useState({ name: '', type: 'full time', payload: '' });

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const token = localStorage.getItem('token');
            const data = await api.getTasks(token);
            setTasks(data);
        } catch (error) {
            console.error("Failed to fetch tasks:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateClick = () => {
        setEditingTask(null);
        setFormData({ name: '', type: 'full time', payload: '' });
        setShowModal(true);
    };

    const handleEditClick = (task) => {
        setEditingTask(task);
        setFormData({ name: task.name, type: task.type, payload: task.payload || '' });
        setShowModal(true);
    };

    const handleDeleteClick = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) return;
        try {
            const token = localStorage.getItem('token');
            await api.deleteTask(id, token);
            setTasks(tasks.filter(t => t.id !== id));
        } catch (error) {
            console.error(error);
            alert("Failed to delete task");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            if (editingTask) {
                await api.updateTask(editingTask.id, formData, token);
            } else {
                await api.createTask(formData, token);
            }
            setShowModal(false);
            fetchTasks();
        } catch (error) {
            console.error(error);
            alert("Failed to save task");
        }
    };

    const getStatusClass = (status) => {
        switch (status?.toLowerCase()) {
            case 'completed': return 'success';
            case 'pending': return 'warning';
            case 'failed': return 'danger';
            case 'running': return 'info';
            default: return 'secondary';
        }
    };

    return (
        <div className="dashboard-container">
            <Sidebar user={user} onLogout={onLogout} />
            <main className="main-content">
                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ position: 'relative', width: '300px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input type="text" placeholder="Search tasks..." style={{ paddingLeft: '3rem' }} />
                    </div>
                    <button className="btn-primary" onClick={handleCreateClick}>
                        <Plus size={18} /> CREATE TASK
                    </button>
                </header>

                <div style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 700 }}>Tasks</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Track, manage and monitor work items</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(450px, 1fr))', gap: '1.5rem' }}>
                    {loading && <p>Loading tasks...</p>}
                    {!loading && tasks.length === 0 && <p>No tasks found.</p>}
                    {tasks.map((task, index) => (
                        <motion.div
                            key={task.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card"
                            style={{ padding: '1.5rem' }}
                        >
                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                                <div style={{ color: 'var(--primary)', marginTop: '0.25rem' }}><CheckSquare size={24} /></div>
                                <div style={{ flex: 1 }}>
                                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>{task.name} <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 400 }}>#{task.id}</span></h3>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>{task.payload || "No description provided"}</p>
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                                <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ fontWeight: 600, color: 'var(--text)' }}>Assignee:</span> {task.owner_id ? `User ${task.owner_id}` : 'Unassigned'}
                                </p>
                                <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ fontWeight: 600, color: 'var(--text)' }}>Type:</span> {task.type}
                                </p>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', gap: '0.75rem' }}>
                                    <span className={`badge badge-${getStatusClass(task.status)}`} style={{
                                        padding: '0.4rem 0.75rem',
                                        borderRadius: '0.5rem',
                                        fontSize: '0.7rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.25rem'
                                    }}>
                                        <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'currentColor' }}></div>
                                        {task.status || 'PENDING'}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <button onClick={() => handleEditClick(task)} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.8125rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                        <Edit2 size={14} /> EDIT
                                    </button>
                                    <button onClick={() => handleDeleteClick(task.id)} style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '0.8125rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                        <Trash2 size={14} /> DELETE
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <AnimatePresence>
                    {showModal && (
                        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                className="glass-card"
                                style={{ width: '400px', padding: '2rem', background: '#1e1e2e' }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{editingTask ? 'Edit Task' : 'Create New Task'}</h3>
                                    <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={20} /></button>
                                </div>
                                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Task Name</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Type</label>
                                        <select
                                            value={formData.type}
                                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                            style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid rgba(255,255,255,0.1)', background: '#2d3748', color: 'white' }}
                                        >
                                            <option value="full time">Full Time</option>
                                            <option value="part time">Part Time</option>
                                            <option value="contract">Contract</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Description / Payload</label>
                                        <textarea
                                            value={formData.payload}
                                            onChange={(e) => setFormData({ ...formData, payload: e.target.value })}
                                            style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', minHeight: '80px' }}
                                        />
                                    </div>
                                    <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>
                                        {editingTask ? 'UPDATE TASK' : 'CREATE TASK'}
                                    </button>
                                </form>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
            </main>
        </div>
    );
};

export default Tasks;
