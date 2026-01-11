import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, Eye, Plus, Search, Filter, X, Save } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { api } from '../services/api';

const Reports = ({ user, onLogout }) => {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ title: '', type: 'Financial', content_summary: '' });

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {
        try {
            const token = localStorage.getItem('token');
            const data = await api.getReports(token);
            setReports(data);
        } catch (error) {
            console.error("Failed to fetch reports:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateReport = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            await api.createReport(formData, token);
            setShowModal(false);
            setFormData({ title: '', type: 'Financial', content_summary: '' });
            fetchReports();
            alert("Report generated successfully!");
        } catch (error) {
            console.error("Failed to generate report:", error);
            // Show the actual error message from backend
            alert(`Failed to generate report: ${error.message || "Unknown error"}`);
        }
    };

    const handleDownload = (report) => {
        const csvContent = "data:text/csv;charset=utf-8,"
            + `ID,Title,Type,Details\n${report.id},${report.title},${report.type},${report.content_summary}`;
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `${report.title.replace(/\s+/g, '_')}_report.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleView = (report) => {
        alert(`Report Details:\nTitle: ${report.title}\nType: ${report.type}\nStatus: ${report.status}\nContent: ${report.content_summary || 'No details available'}`);
    };

    return (
        <div className="dashboard-container">
            <Sidebar user={user} onLogout={onLogout} />
            <main className="main-content">
                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ position: 'relative', width: '300px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input type="text" placeholder="Search reports..." style={{ paddingLeft: '3rem' }} />
                    </div>
                    <button className="btn-primary" onClick={() => setShowModal(true)}>
                        <Plus size={18} /> GENERATE REPORT
                    </button>
                </header>

                <div style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 700 }}>Reports</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Generate and analyze organizational reports</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
                    {loading && <p>Loading reports...</p>}
                    {!loading && reports.length === 0 && <p>No reports found.</p>}
                    {reports.map((report, index) => (
                        <motion.div
                            key={report.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card"
                            style={{ padding: '1.5rem' }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', gap: '0.75rem' }}>
                                    <div style={{ color: 'var(--primary)' }}><FileText size={24} /></div>
                                    <div>
                                        <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>{report.title} <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 400 }}>R-{report.id}</span></h3>
                                        <div style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                                            <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}><span style={{ fontWeight: 600, color: 'var(--text)' }}>Type:</span> {report.type}</p>
                                            <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}><span style={{ fontWeight: 600, color: 'var(--text)' }}>Owner:</span> User {report.owner_id}</p>
                                            <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}><span style={{ fontWeight: 600, color: 'var(--text)' }}>Generated On:</span> {new Date(report.generated_at).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
                                <span className="badge badge-success" style={{
                                    padding: '0.4rem 1rem',
                                    borderRadius: '0.5rem',
                                    background: 'rgba(34, 197, 94, 0.1)',
                                    color: '#22c55e'
                                }}>
                                    {report.status}
                                </span>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <button onClick={() => handleView(report)} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.8125rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                        <Eye size={16} /> VIEW
                                    </button>
                                    <button onClick={() => handleDownload(report)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.8125rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                        <Download size={16} /> DOWNLOAD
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
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Generate Report</h3>
                                    <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={20} /></button>
                                </div>
                                <form onSubmit={handleCreateReport} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Report Title</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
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
                                            <option value="Financial">Financial</option>
                                            <option value="Performance">Performance</option>
                                            <option value="Security">Security</option>
                                            <option value="Operational">Operational</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Summary / Content</label>
                                        <textarea
                                            value={formData.content_summary}
                                            onChange={(e) => setFormData({ ...formData, content_summary: e.target.value })}
                                            style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', minHeight: '80px' }}
                                        />
                                    </div>
                                    <button type="submit" className="btn-primary" style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                                        <Save size={16} /> GENERATE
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

export default Reports;
