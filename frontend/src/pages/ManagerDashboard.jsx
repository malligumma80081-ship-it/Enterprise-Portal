import { motion } from 'framer-motion';
import { Users, ClipboardList, DollarSign, BarChart2, Bell, ShieldCheck, MoreVertical } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Sidebar from '../components/Sidebar';

const data = [
    { name: 'Sales', value: 72 },
    { name: 'Marketing', value: 65 },
    { name: 'Engineering', value: 92 },
    { name: 'Support', value: 85 },
    { name: 'HR', value: 60 },
];

const ManagerDashboard = ({ user, onLogout }) => {
    return (
        <div className="dashboard-container">
            <Sidebar user={user} onLogout={onLogout} />
            <main className="main-content">
                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '1.875rem', fontWeight: 700 }}>Welcome back, <span className="gradient-text">{user.name.split(' ')[0]}!</span></h1>
                        <p style={{ color: 'var(--text-muted)' }}>Track team performance, manage approvals, and view department analytics.</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ position: 'relative' }}>
                            <Bell size={20} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} />
                            <div style={{ position: 'absolute', top: -4, right: -4, width: 8, height: 8, background: '#ef4444', borderRadius: '50%' }}></div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'var(--glass)', padding: '0.5rem 1rem', borderRadius: '2rem', border: '1px solid var(--glass-border)' }}>
                            <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--gradient-1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700 }}>{user.name[0]}</div>
                            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{user.name}</span>
                        </div>
                    </div>
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <section className="stats-grid">
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card stat-card" style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <div>
                                    <p className="stat-label">Team Members</p>
                                    <h3 className="stat-value">24</h3>
                                    <p style={{ fontSize: '0.75rem', color: '#22c55e', marginTop: '0.5rem' }}>↗ 12% from last period</p>
                                </div>
                                <div style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', width: 40, height: 40, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Users size={20} />
                                </div>
                            </motion.div>
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card stat-card" style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <div>
                                    <p className="stat-label">Pending Approvals</p>
                                    <h3 className="stat-value">7</h3>
                                    <p style={{ fontSize: '0.75rem', color: '#22c55e', marginTop: '0.5rem' }}>↗ 2% from last period</p>
                                </div>
                                <div style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', width: 40, height: 40, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <ClipboardList size={20} />
                                </div>
                            </motion.div>
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card stat-card" style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <div>
                                    <p className="stat-label">Department Revenue</p>
                                    <h3 className="stat-value">$284K</h3>
                                    <p style={{ fontSize: '0.75rem', color: '#22c55e', marginTop: '0.5rem' }}>↗ 15.3% from last period</p>
                                </div>
                                <div style={{ background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', width: 40, height: 40, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <DollarSign size={20} />
                                </div>
                            </motion.div>
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card stat-card" style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <div>
                                    <p className="stat-label">Task Completion</p>
                                    <h3 className="stat-value">87%</h3>
                                    <p style={{ fontSize: '0.75rem', color: '#22c55e', marginTop: '0.5rem' }}>↗ 5.2% from last period</p>
                                </div>
                                <div style={{ background: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6', width: 40, height: 40, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <BarChart2 size={20} />
                                </div>
                            </motion.div>
                        </section>

                        <section className="glass-card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <h3 style={{ fontWeight: 600 }}>Team Performance by Department</h3>
                                <MoreVertical size={18} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} />
                            </div>
                            <div style={{ height: '300px' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={data}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                        <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                        <Tooltip
                                            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                            contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                        />
                                        <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
                                    </BarChart>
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
                                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                                    <ShieldCheck size={16} />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.875rem', fontWeight: 500 }}>Q4 Report uploaded</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Sarah M. • 15 min ago</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(34, 197, 94, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#22c55e', flexShrink: 0 }}>
                                    <ShieldCheck size={16} />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.875rem', fontWeight: 500 }}>Project milestone completed</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Team Alpha • 1 hour ago</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f59e0b', flexShrink: 0 }}>
                                    <ShieldCheck size={16} />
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

export default ManagerDashboard;
