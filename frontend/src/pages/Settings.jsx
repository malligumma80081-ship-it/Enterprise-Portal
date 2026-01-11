import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, Lock, Smartphone, Mail, Globe } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { api } from '../services/api';

const Settings = ({ user, onLogout }) => {
    // Local state for form fields
    const [fullName, setFullName] = useState(user.name || '');
    const [email, setEmail] = useState(user.email || '');

    // Preferences state
    const [preferences, setPreferences] = useState({
        is_2fa_enabled: false,
        receive_emails: true,
        receive_sms: false,
        receive_weekly_summary: true
    });

    const [loading, setLoading] = useState(false);

    // Load initial user data/preferences
    useEffect(() => {
        if (user) {
            setFullName(user.full_name || user.name || '');
            setEmail(user.email || '');
            setPreferences({
                is_2fa_enabled: user.is_2fa_enabled || false,
                receive_emails: user.receive_emails !== undefined ? user.receive_emails : true,
                receive_sms: user.receive_sms || false,
                receive_weekly_summary: user.receive_weekly_summary !== undefined ? user.receive_weekly_summary : true
            });
        }
    }, [user]);

    const handleUpdateProfile = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            await api.updateProfile({
                full_name: fullName,
                email: email
            }, token);
            alert('Profile updated successfully!');
        } catch (error) {
            console.error(error);
            alert('Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    const togglePreference = async (key) => {
        const newValue = !preferences[key];
        setPreferences(prev => ({ ...prev, [key]: newValue }));

        // Auto-save preference
        try {
            const token = localStorage.getItem('token');
            await api.updateProfile({ [key]: newValue }, token);
        } catch (error) {
            console.error(error);
            // Revert on failure
            setPreferences(prev => ({ ...prev, [key]: !newValue }));
        }
    };

    return (
        <div className="dashboard-container">
            <Sidebar user={user} onLogout={onLogout} />
            <main className="main-content">
                <div style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 700 }}>Settings</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Manage your account and application preferences</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    <motion.section
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-card"
                        style={{ padding: '2rem' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                            <User size={20} style={{ color: 'var(--primary)' }} />
                            <h3 style={{ fontWeight: 600 }}>Profile Settings</h3>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Full Name</label>
                                <input
                                    type="text"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Email</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                            <button
                                className="btn-primary"
                                style={{ marginTop: '1rem' }}
                                onClick={handleUpdateProfile}
                                disabled={loading}
                            >
                                {loading ? 'UPDATING...' : 'UPDATE PROFILE'}
                            </button>
                        </div>
                    </motion.section>

                    <motion.section
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="glass-card"
                        style={{ padding: '2rem' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                            <Bell size={20} style={{ color: '#f59e0b' }} />
                            <h3 style={{ fontWeight: 600 }}>Notifications</h3>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <p style={{ fontSize: '0.9375rem', fontWeight: 500 }}>Email Notifications</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Receive daily summary</p>
                                </div>
                                <div
                                    onClick={() => togglePreference('receive_emails')}
                                    style={{
                                        width: 40, height: 20,
                                        background: preferences.receive_emails ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                                        borderRadius: 10, position: 'relative', cursor: 'pointer', transition: '0.2s'
                                    }}
                                >
                                    <div style={{
                                        position: 'absolute',
                                        left: preferences.receive_emails ? '22px' : '2px',
                                        top: 2, width: 16, height: 16, background: 'white', borderRadius: '50%', transition: '0.2s'
                                    }}></div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <p style={{ fontSize: '0.9375rem', fontWeight: 500 }}>SMS Alerts</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Security notifications</p>
                                </div>
                                <div
                                    onClick={() => togglePreference('receive_sms')}
                                    style={{
                                        width: 40, height: 20,
                                        background: preferences.receive_sms ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                                        borderRadius: 10, position: 'relative', cursor: 'pointer', transition: '0.2s'
                                    }}
                                >
                                    <div style={{
                                        position: 'absolute',
                                        left: preferences.receive_sms ? '22px' : '2px',
                                        top: 2, width: 16, height: 16, background: 'white', borderRadius: '50%', transition: '0.2s'
                                    }}></div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <p style={{ fontSize: '0.9375rem', fontWeight: 500 }}>Weekly Summary</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Performance analytics</p>
                                </div>
                                <div
                                    onClick={() => togglePreference('receive_weekly_summary')}
                                    style={{
                                        width: 40, height: 20,
                                        background: preferences.receive_weekly_summary ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                                        borderRadius: 10, position: 'relative', cursor: 'pointer', transition: '0.2s'
                                    }}
                                >
                                    <div style={{
                                        position: 'absolute',
                                        left: preferences.receive_weekly_summary ? '22px' : '2px',
                                        top: 2, width: 16, height: 16, background: 'white', borderRadius: '50%', transition: '0.2s'
                                    }}></div>
                                </div>
                            </div>
                        </div>
                    </motion.section>

                    <motion.section
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass-card"
                        style={{ padding: '2rem' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                            <Shield size={20} style={{ color: '#ef4444' }} />
                            <h3 style={{ fontWeight: 600 }}>Security</h3>
                        </div>
                        <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Last password change: 15 days ago</p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <button className="btn-secondary" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>CHANGE PASSWORD</button>
                            <button
                                className="btn-secondary"
                                onClick={() => togglePreference('is_2fa_enabled')}
                                style={{
                                    width: '100%', display: 'flex', justifyContent: 'center',
                                    borderColor: preferences.is_2fa_enabled ? '#ef4444' : 'var(--primary)',
                                    color: preferences.is_2fa_enabled ? '#ef4444' : 'var(--primary)'
                                }}
                            >
                                {preferences.is_2fa_enabled ? 'DISABLE TWO-FACTOR AUTHENTICATION' : 'ENABLE TWO-FACTOR AUTHENTICATION'}
                            </button>
                        </div>
                    </motion.section>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="glass-card"
                    style={{ marginTop: '2rem', padding: '1.5rem' }}
                >
                    <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.5rem' }}>Role Information</h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>You are logged in as <span style={{ color: 'var(--text)', fontWeight: 600, textTransform: 'uppercase' }}>{user.role}</span>. You can manage teams and reports.</p>
                </motion.div>
            </main>
        </div>
    );
};

export default Settings;
