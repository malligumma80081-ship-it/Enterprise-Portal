import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Zap, Target, Layout, Bell, MoreVertical } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Sidebar from '../components/Sidebar';
import { api } from '../services/api';

const UserDashboard = ({ user, onLogout }) => {
    const [stats, setStats] = useState({
        completed_tasks: 0,
        total_tasks: 0,
        active_projects: 0
    });
    const [recentTasks, setRecentTasks] = useState([]);
    const [chartData, setChartData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem('token');

                // Fetch stats
                const statsData = await api.getDashboardStats(token);
                setStats(statsData);

                // Fetch recent tasks
                const tasksData = await api.getTasks(token, { limit: 3 });
                setRecentTasks(tasksData);

                // Fetch analytics (mock data for chart)
                const analyticsData = await api.getAnalytics(token, { start_date: '2024-01-01', end_date: '2024-01-07' });
                // Transform analytics data if needed, for now using static data as placeholder or response data
                // Assuming analyticsData.data exists
                if (analyticsData.data) {
                    setChartData(analyticsData.data.map(d => ({
                        name: new Date(d.date).toLocaleDateString('en-US', { weekday: 'short' }),
                        accuracy: d.value, // Mapping value to accuracy for demo
                        productivity: d.value * 0.8
                    })));
                }

            } catch (error) {
                console.error("Failed to fetch dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Fallback chart data if empty
    const displayChartData = chartData.length > 0 ? chartData : [
        { name: 'Mon', accuracy: 85, productivity: 65 },
        { name: 'Tue', accuracy: 88, productivity: 80 },
        { name: 'Wed', accuracy: 92, productivity: 45 },
        { name: 'Thu', accuracy: 85, productivity: 90 },
        { name: 'Fri', accuracy: 95, productivity: 70 },
        { name: 'Sat', accuracy: 98, productivity: 30 },
        { name: 'Sun', accuracy: 96, productivity: 40 },
    ];

    return (
        <div className="dashboard-container">
            <Sidebar user={user} onLogout={onLogout} />
            <main className="main-content">
                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '1.875rem', fontWeight: 700 }}>Welcome back, <span className="gradient-text">{user?.full_name?.split(' ')[0] || user.name.split(' ')[0]}!</span></h1>
                        <p style={{ color: 'var(--text-muted)' }}>Focus on your goals and track your progress.</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ position: 'relative' }}>
                            <Bell size={20} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} />
                        </div>
                        <button className="btn-primary"><Layout size={18} /> Customize</button>
                    </div>
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <section className="stats-grid">
                            <motion.div whileHover={{ y: -5 }} className="glass-card stat-card">
                                <div>
                                    <p className="stat-label">Tasks Done</p>
                                    <h3 className="stat-value">{stats.completed_tasks}</h3>
                                </div>
                                <div style={{ background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', width: 40, height: 40, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <CheckCircle2 size={20} />
                                </div>
                            </motion.div>
                            <motion.div whileHover={{ y: -5 }} className="glass-card stat-card">
                                <div>
                                    <p className="stat-label">Total Tasks</p>
                                    <h3 className="stat-value">{stats.total_tasks}</h3>
                                </div>
                                <div style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', width: 40, height: 40, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Clock size={20} />
                                </div>
                            </motion.div>
                            <motion.div whileHover={{ y: -5 }} className="glass-card stat-card">
                                <div>
                                    <p className="stat-label">Active Projects</p>
                                    <h3 className="stat-value">{stats.active_projects}</h3>
                                </div>
                                <div style={{ background: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6', width: 40, height: 40, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Target size={20} />
                                </div>
                            </motion.div>
                        </section>

                        <section className="glass-card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <h3 style={{ fontWeight: 600 }}>Performance & Accuracy</h3>
                                <MoreVertical size={18} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} />
                            </div>
                            <div style={{ height: '300px' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={displayChartData}>
                                        <defs>
                                            <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                            </linearGradient>
                                            <linearGradient id="colorProd" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="var(--secondary)" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="var(--secondary)" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                        <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                        <Tooltip
                                            contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                        />
                                        <Area type="monotone" dataKey="accuracy" stroke="var(--primary)" fillOpacity={1} fill="url(#colorAcc)" strokeWidth={3} />
                                        <Area type="monotone" dataKey="productivity" stroke="var(--secondary)" fillOpacity={1} fill="url(#colorProd)" strokeWidth={3} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </section>
                    </div>

                    <section className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ fontWeight: 600, marginBottom: '1.5rem' }}>Up Next</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {recentTasks.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No pending tasks</p>}
                            {recentTasks.map(task => (
                                <div key={task.id} style={{ display: 'flex', gap: '1rem' }}>
                                    <div style={{ width: 32, height: 32, borderRadius: '8px', background: 'var(--glass)', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                                        <Zap size={16} />
                                    </div>
                                    <div style={{ overflow: 'hidden' }}>
                                        <p style={{ fontSize: '0.875rem', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{task.name}</p>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{task.status} • {task.type}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default UserDashboard;
