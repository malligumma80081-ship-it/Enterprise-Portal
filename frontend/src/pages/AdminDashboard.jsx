import { motion } from 'framer-motion';
import { Users, Activity, ShieldCheck, Zap, Bell, MoreVertical, Search } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Sidebar from '../components/Sidebar';

const data = [
    { name: 'Mon', value: 120 },
    { name: 'Tue', value: 160 },
    { name: 'Wed', value: 140 },
    { name: 'Thu', value: 230 },
    { name: 'Fri', value: 180 },
    { name: 'Sat', value: 100 },
    { name: 'Sun', value: 80 },
];

const AdminDashboard = ({ user, onLogout }) => {
    return (
        <div className="dashboard-container">
            <Sidebar user={user} onLogout={onLogout} />
            <main className="main-content">
                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ position: 'relative', width: '300px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input type="text" placeholder="Search..." style={{ paddingLeft: '3rem' }} />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <div style={{ position: 'relative' }}>
                            <Bell size={20} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} />
                            <div style={{ position: 'absolute', top: -4, right: -4, width: 8, height: 8, background: '#ef4444', borderRadius: '50%' }}></div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'var(--glass)', padding: '0.5rem 1rem', borderRadius: '2rem', border: '1px solid var(--glass-border)' }}>
                            <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700, color: 'white' }}>{user.name[0]}</div>
                            <div>
                                <p style={{ fontSize: '0.875rem', fontWeight: 600, lineHeight: 1 }}>{user.name}</p>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Admin</p>
                            </div>
                        </div>
                    </div>
                </header>

                <div>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Welcome back, <span className="gradient-text">{user.name.split(' ')[0]}!</span></h1>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Monitor system health, manage users, and configure platform settings.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <section className="stats-grid">
                            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="glass-card stat-card" style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <div>
                                    <p className="stat-label">Total Users</p>
                                    <h3 className="stat-value">1,284</h3>
                                    <p style={{ fontSize: '0.75rem', color: '#22c55e', marginTop: '0.5rem' }}>↗ 12.5% from last period</p>
                                </div>
                                <div style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', width: 40, height: 40, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Users size={20} />
                                </div>
                            </motion.div>
                            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="glass-card stat-card" style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <div>
                                    <p className="stat-label">System Health</p>
                                    <h3 className="stat-value">99.9%</h3>
                                    <p style={{ fontSize: '0.75rem', color: '#22c55e', marginTop: '0.5rem' }}>↗ 0.1% from last period</p>
                                </div>
                                <div style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', width: 40, height: 40, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Activity size={20} />
                                </div>
                            </motion.div>
                            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} className="glass-card stat-card" style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <div>
                                    <p className="stat-label">Security Score</p>
                                    <h3 className="stat-value">A+</h3>
                                </div>
                                <div style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', width: 40, height: 40, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <ShieldCheck size={20} />
                                </div>
                            </motion.div>
                            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="glass-card stat-card" style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <div>
                                    <p className="stat-label">Active Sessions</p>
                                    <h3 className="stat-value">342</h3>
                                    <p style={{ fontSize: '0.75rem', color: '#22c55e', marginTop: '0.5rem' }}>↗ 8.2% from last period</p>
                                </div>
                                <div style={{ background: 'rgba(236, 72, 153, 0.1)', color: '#ec4899', width: 40, height: 40, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Zap size={20} />
                                </div>
                            </motion.div>
                        </section>

                        <section className="glass-card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <h3 style={{ fontWeight: 600 }}>User Activity (Last 7 Days)</h3>
                                <MoreVertical size={18} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} />
                            </div>
                            <div style={{ height: '300px' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={data}>
                                        <defs>
                                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                        <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                        <Tooltip
                                            contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                        />
                                        <Area type="monotone" dataKey="value" stroke="var(--primary)" fillOpacity={1} fill="url(#colorValue)" strokeWidth={3} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </section>
                    </div>

                    <section className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ fontWeight: 600 }}>Recent Activity</h3>
                            <span style={{ fontSize: '0.75rem', color: 'var(--primary)', cursor: 'pointer' }}>View all</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6', flexShrink: 0 }}>
                                    <Users size={16} />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.875rem', fontWeight: 500 }}>New user registered</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>System • 2 min ago</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981', flexShrink: 0 }}>
                                    <Zap size={16} />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.875rem', fontWeight: 500 }}>Q4 Report uploaded</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Sarah M. • 15 min ago</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(34, 197, 94, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#22c55e', flexShrink: 0 }}>
                                    <Zap size={16} />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.875rem', fontWeight: 500 }}>Project milestone completed</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Team Alpha • 1 hour ago</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(239, 68, 68, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444', flexShrink: 0 }}>
                                    <Activity size={16} />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.875rem', fontWeight: 500 }}>Server maintenance scheduled</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>IT Dept • 2 hours ago</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
