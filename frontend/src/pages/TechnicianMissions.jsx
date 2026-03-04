import React, { useState, useEffect } from 'react';
import api from '../api';
import TechnicianTimer from '../components/TechnicianTimer';
import './TechnicianMissions.css';

const TechnicianMissions = () => {
    const [missions, setMissions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMissions();
    }, []);

    const fetchMissions = async () => {
        try {
            const res = await api.get('/interventions');
            setMissions(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleStartMission = async (id) => {
        try {
            await api.put(`/interventions/${id}`, { status: 'In Progress' });
            fetchMissions();
        } catch (err) {
            console.error(err);
        }
    };

    const handleCompleteMission = async (id, repairStatus = 'Waiting') => {
        try {
            await api.put(`/interventions/${id}`, {
                status: 'Completed',
                repairStatus: repairStatus
            });
            fetchMissions();
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div className="loading">Loading missions...</div>;

    return (
        <div className="missions-page">
            <header className="page-header">
                <h2>My Missions</h2>
                <p>Manage your diagnostic and repair tasks</p>
            </header>

            <div className="missions-grid">
                {missions.length === 0 ? (
                    <div className="no-missions glass">No missions assigned yet.</div>
                ) : (
                    missions.map(mission => (
                        <div key={mission._id} className="mission-card glass">
                            <div className="mission-type-badge">{mission.missionType}</div>
                            <div className="mission-info">
                                <h3>{mission.machine?.name || 'Unknown Machine'}</h3>
                                <p className="desc">{mission.description}</p>
                                <div className="meta">
                                    <span>📍 {mission.machine?.location || 'N/A'}</span>
                                    <span>⚠️ {mission.status}</span>
                                </div>
                            </div>

                            {mission.status === 'Assigned' && (
                                <button
                                    className="btn-primary start-btn"
                                    onClick={() => handleStartMission(mission._id)}
                                >
                                    Start Mission
                                </button>
                            )}

                            {mission.status === 'In Progress' && (
                                <div className="mission-active-controls">
                                    <TechnicianTimer
                                        estimatedTime={mission.estimatedTime || 60}
                                        startTime={mission.startDate}
                                    />

                                    {mission.missionType === 'Diagnostic' ? (
                                        <div className="action-btns">
                                            <button
                                                className="btn-success"
                                                onClick={() => handleCompleteMission(mission._id, 'Reparable')}
                                            >
                                                Reparable
                                            </button>
                                            <button
                                                className="btn-danger"
                                                onClick={() => handleCompleteMission(mission._id, 'Non-reparable')}
                                            >
                                                Non-reparable
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            className="btn-success full-width"
                                            onClick={() => handleCompleteMission(mission._id)}
                                        >
                                            Mark as Repaired
                                        </button>
                                    )}
                                </div>
                            )}

                            {mission.status === 'Completed' && (
                                <div className="mission-completed">
                                    <span className="status-badge success">Completed</span>
                                    {mission.repairStatus !== 'Waiting' && (
                                        <span className={`repair-badge ${mission.repairStatus.toLowerCase()}`}>
                                            {mission.repairStatus}
                                        </span>
                                    )}
                                    <p className="duration">Duration: {mission.actualDuration} min</p>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default TechnicianMissions;
