import { LayoutDashboard, BarChart, Settings, LogOut, ShieldCheck, FileText, CheckSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

const Sidebar = ({ user, onLogout }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const getLinks = () => {
        return [
            { id: 'dash', name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
            { id: 'analytics', name: 'Analytics', icon: <BarChart size={20} />, path: '/analytics' },
            { id: 'reports', name: 'Reports', icon: <FileText size={20} />, path: '/reports' },
            { id: 'tasks', name: 'Tasks', icon: <CheckSquare size={20} />, path: '/tasks' },
            { id: 'settings', name: 'Settings', icon: <Settings size={20} />, path: '/settings' },
        ];
    };

    const links = getLinks();

    return (
        <div className="sidebar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'var(--primary)',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)'
                }}>
                    <ShieldCheck color="white" size={24} />
                </div>
                <div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, lineHeight: 1 }}>Enterprise</h2>
                    <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Management System</p>
                </div>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                {links.map((link) => {
                    const isActive = location.pathname === link.path;
                    return (
                        <motion.div
                            key={link.id}
                            whileHover={{ x: 5 }}
                            onClick={() => navigate(link.path)}
                            style={{
                                padding: '0.75rem 1rem',
                                borderRadius: '0.75rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                cursor: 'pointer',
                                background: isActive ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                                color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                                border: isActive ? '1px solid rgba(99, 102, 241, 0.2)' : '1px solid transparent',
                                transition: 'all 0.2s'
                            }}
                        >
                            {link.icon}
                            <span style={{ fontSize: '0.9375rem', fontWeight: 500 }}>{link.name}</span>
                        </motion.div>
                    );
                })}
            </nav>

            <div className="glass-card" style={{ padding: '1rem', marginTop: 'auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: 'var(--gradient-1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 700,
                        fontSize: '0.875rem'
                    }}>
                        {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div style={{ flex: 1, overflow: 'hidden' }}>
                        <p style={{ fontSize: '0.875rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name}</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>{user.role}</p>
                    </div>
                </div>
                <button
                    onClick={onLogout}
                    style={{
                        width: '100%',
                        background: 'transparent',
                        border: '1px solid var(--glass-border)',
                        color: 'var(--text)',
                        padding: '0.5rem',
                        borderRadius: '0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        cursor: 'pointer',
                        fontSize: '0.875rem'
                    }}
                >
                    <LogOut size={16} /> Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
