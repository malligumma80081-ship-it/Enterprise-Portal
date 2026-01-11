import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Building2, ShieldCheck, Users, User, ArrowRight } from 'lucide-react';

import { api } from '../services/api';

const LoginPage = ({ onLogin }) => {
    const [selectedRole, setSelectedRole] = useState('manager');
    const [email, setEmail] = useState('user@example.com');
    const [password, setPassword] = useState('securepassword123');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const roles = [
        { id: 'admin', title: 'Admin', desc: 'Full system access, user management, and configurations', icon: <ShieldCheck size={20} /> },
        { id: 'manager', title: 'Manager', desc: 'Team oversight, approvals, and reporting capabilities', icon: <Users size={20} /> },
        { id: 'user', title: 'User', desc: 'Personal tasks, profile, and limited data access', icon: <User size={20} /> }
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // 1. Get Token
            const data = await api.login(email, password);
            localStorage.setItem('token', data.access_token);

            // 2. Mock Role for now (since /users/me isn't implemented yet, or we can assume it based on login)
            // In a real app we would decode the token or call /users/me
            // For this assessment, we'll respect the selectedRole for UI navigation, 
            // but use the real authentication for validity.

            onLogin({
                role: selectedRole, // We keep this for UI demo purposes as requested in the first prompt
                email: email,
                name: 'Enterprise User',
                token: data.access_token
            });

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const selectRole = (role) => {
        setSelectedRole(role);
        if (role === 'admin') setEmail('admin@enterprise.com');
        else if (role === 'manager') setEmail('manager@enterprise.com');
        else setEmail('user@enterprise.com');
    };

    return (
        <div className="login-page" style={{
            display: 'flex',
            minHeight: '100vh',
            background: 'var(--bg-dark)'
        }}>
            {/* Left Side */}
            <div className="login-left" style={{
                flex: 1,
                padding: '4rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                background: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url("https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80") center/cover'
            }}>
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div style={{
                        width: '64px',
                        height: '64px',
                        background: 'var(--primary)',
                        borderRadius: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '2rem',
                        boxShadow: '0 0 30px rgba(99, 102, 241, 0.5)'
                    }}>
                        <Building2 color="white" size={32} />
                    </div>
                    <h1 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>
                        Enterprise <span className="gradient-text">Portal</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '500px', lineHeight: 1.6, marginBottom: '3rem' }}>
                        Secure access to your organization's management system. Role-based dashboards with real-time analytics and comprehensive controls.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {roles.map(role => (
                            <div key={role.id} style={{
                                display: 'flex',
                                gap: '1rem',
                                padding: '1.5rem',
                                borderRadius: '1rem',
                                background: selectedRole === role.id ? 'rgba(255,255,255,0.05)' : 'transparent',
                                border: selectedRole === role.id ? '1px solid var(--primary)' : '1px solid transparent',
                                transition: 'all 0.3s'
                            }}>
                                <div style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '8px',
                                    background: selectedRole === role.id ? 'var(--primary)' : 'var(--glass)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white'
                                }}>
                                    {role.icon}
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: 600, fontSize: '1rem' }}>{role.title}</h4>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{role.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Right Side */}
            <div className="login-right" style={{
                flex: 0.8,
                padding: '4rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                background: 'var(--bg-dark)',
                zIndex: 1
            }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="glass-card"
                    style={{ padding: '3rem', maxWidth: '500px', margin: '0 auto', width: '100%' }}
                >
                    <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Welcome back</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}>Sign in to access your dashboard</p>

                    <div style={{ marginBottom: '2rem' }}>
                        <p style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-muted)' }}>QUICK DEMO ACCESS</p>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                            {roles.map(role => (
                                <button
                                    key={role.id}
                                    onClick={() => selectRole(role.id)}
                                    style={{
                                        padding: '0.75rem',
                                        borderRadius: '0.5rem',
                                        border: '1px solid',
                                        borderColor: selectedRole === role.id ? 'var(--primary)' : 'var(--glass-border)',
                                        background: selectedRole === role.id ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                                        color: selectedRole === role.id ? 'var(--primary)' : 'var(--text)',
                                        fontSize: '0.875rem',
                                        fontWeight: 600,
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    {role.title}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div style={{ position: 'relative', textAlign: 'center', marginBottom: '2rem' }}>
                        <hr style={{ borderColor: 'var(--glass-border)', margin: '0' }} />
                        <span style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background: 'rgb(26, 35, 50)',
                            padding: '0 1rem',
                            fontSize: '0.75rem',
                            color: 'var(--text-muted)',
                            fontWeight: 600
                        }}>OR ENTER CREDENTIALS</span>
                    </div>

                    {error && (
                        <div style={{
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            background: 'rgba(239, 68, 68, 0.1)',
                            border: '1px solid var(--danger)',
                            color: 'var(--danger)',
                            fontSize: '0.875rem',
                            marginBottom: '1rem',
                            textAlign: 'center'
                        }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Email Address</label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    style={{ paddingLeft: '3rem' }}
                                    placeholder="name@enterprise.com"
                                />
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Password</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    style={{ paddingLeft: '3rem' }}
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem', marginTop: '1rem' }}>
                            Sign In <ArrowRight size={18} />
                        </button>
                    </form>

                    <p style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                        Don't have an account? <a href="/register" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 600 }}>Create one</a>
                    </p>
                    <p style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        This is a demo application. Select a role above to explore role-specific features.
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default LoginPage;
