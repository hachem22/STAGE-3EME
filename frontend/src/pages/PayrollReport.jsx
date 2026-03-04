import React, { useState, useEffect } from 'react';
import api from '../api';
import './PayrollReport.css';

const PayrollReport = () => {
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await api.get('/interventions/technician-hours');
            setStats(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const formatTime = (minutes) => {
        const h = Math.floor(minutes / 60);
        const m = minutes % 60;
        return `${h}h ${m}m`;
    };

    if (loading) return <div className="loading">Loading payroll data...</div>;

    return (
        <div className="payroll-page">
            <header className="page-header">
                <h2>Technician Payroll</h2>
                <p>Verified work hours and mission performance tracking</p>
            </header>

            <div className="payroll-container glass">
                <table className="payroll-table">
                    <thead>
                        <tr>
                            <th>Technician</th>
                            <th>Email</th>
                            <th>Missions</th>
                            <th>Total Time</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stats.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="no-data">No work hours recorded yet.</td>
                            </tr>
                        ) : (
                            stats.map(stat => (
                                <tr key={stat._id}>
                                    <td className="tech-name">{stat.name}</td>
                                    <td>{stat.email}</td>
                                    <td>{stat.missionCount} missions</td>
                                    <td className="total-time">{formatTime(stat.totalMinutes)}</td>
                                    <td><span className="status-pill active">Ready for Payroll</span></td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <div className="payroll-summary">
                <div className="summary-card glass">
                    <span className="label">Total Technicians</span>
                    <span className="value">{stats.length}</span>
                </div>
                <div className="summary-card glass">
                    <span className="label">Total Missions Done</span>
                    <span className="value">
                        {stats.reduce((acc, curr) => acc + curr.missionCount, 0)}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default PayrollReport;
