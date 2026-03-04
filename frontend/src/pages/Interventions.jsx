import React, { useState, useEffect, useContext } from 'react';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { Plus, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const Interventions = () => {
    const [interventions, setInterventions] = useState([]);
    const [machines, setMachines] = useState([]);
    const [technicians, setTechnicians] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const { user } = useContext(AuthContext);
    const [formData, setFormData] = useState({ machine: '', technician: '', description: '' });

    useEffect(() => {
        fetchInterventions();
        if (user?.role === 'Admin' || user?.role === 'Manager') {
            fetchResources();
        }
    }, [user]);

    const fetchInterventions = async () => {
        try {
            const res = await api.get('/interventions');
            setInterventions(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchResources = async () => {
        try {
            const [mRes, tRes] = await Promise.all([
                api.get('/machines'),
                api.get('/auth/all')
            ]);
            setMachines(mRes.data);
            setTechnicians(tRes.data.filter(u => u.role === 'Technician'));
        } catch (err) {
            console.error(err);
        }
    };

    const handleCreateIntervention = async (e) => {
        e.preventDefault();
        try {
            await api.post('/interventions', formData);
            setShowModal(false);
            setFormData({ machine: '', technician: '', description: '' });
            fetchInterventions();
        } catch (err) {
            alert('Error creating intervention');
        }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            await api.put(`/interventions/${id}`, { status });
            fetchInterventions();
        } catch (err) {
            alert('Failed to update status');
        }
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Completed': return { color: 'var(--success)', icon: <CheckCircle size={16} /> };
            case 'In Progress': return { color: 'var(--primary)', icon: <Clock size={16} /> };
            case 'Assigned': return { color: 'var(--warning)', icon: <AlertCircle size={16} /> };
            default: return { color: 'var(--text-secondary)', icon: null };
        }
    };

    return (
        <div className="interventions-page">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h1>Interventions & Missions</h1>
                {(user?.role === 'Admin' || user?.role === 'Manager') && (
                    <button
                        className="btn-primary"
                        style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                        onClick={() => setShowModal(true)}
                    >
                        <Plus size={20} /> Nouvelle Intervention
                    </button>
                )}
            </div>

            {/* Modal */}
            {showModal && (
                <div className="modal-overlay" style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center',
                    alignItems: 'center', zIndex: 1000, backdropFilter: 'blur(5px)'
                }}>
                    <div className="glass" style={{ width: '450px', padding: '30px' }}>
                        <h2 style={{ marginBottom: '20px' }}>Assigner une Mission</h2>
                        <form onSubmit={handleCreateIntervention}>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', marginBottom: '5px' }}>Machine</label>
                                <select
                                    required
                                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                                    value={formData.machine}
                                    onChange={(e) => setFormData({ ...formData, machine: e.target.value })}
                                >
                                    <option value="" style={{ background: '#0f172a' }}>Sélectionner une machine</option>
                                    {machines.map(m => (
                                        <option key={m._id} value={m._id} style={{ background: '#0f172a' }}>{m.model} - {m.serialNumber}</option>
                                    ))}
                                </select>
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', marginBottom: '5px' }}>Technicien</label>
                                <select
                                    required
                                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                                    value={formData.technician}
                                    onChange={(e) => setFormData({ ...formData, technician: e.target.value })}
                                >
                                    <option value="" style={{ background: '#0f172a' }}>Sélectionner un technicien</option>
                                    {technicians.map(t => (
                                        <option key={t._id} value={t._id} style={{ background: '#0f172a' }}>{t.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div style={{ marginBottom: '25px' }}>
                                <label style={{ display: 'block', marginBottom: '5px' }}>Description de la panne</label>
                                <textarea
                                    required
                                    rows="3"
                                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.05)', color: 'white', resize: 'none' }}
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Assigner</button>
                                <button type="button" onClick={() => setShowModal(false)} style={{
                                    flex: 1, padding: '10px', borderRadius: '12px', border: '1px solid var(--card-border)', background: 'transparent', color: 'white', cursor: 'pointer'
                                }}>Annuler</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
                {interventions.map(item => {
                    const statusInfo = getStatusStyle(item.status);
                    return (
                        <div key={item._id} className="glass" style={{ padding: '24px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                                <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{item.machine?.model}</div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: statusInfo.color, fontSize: '0.9rem', fontWeight: 'bold' }}>
                                    {statusInfo.icon} {item.status}
                                </div>
                            </div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '20px' }}>{item.description}</p>

                            <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ fontSize: '0.85rem' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>Technicien:</span> {item.technician?.name}
                                </div>

                                {user?.role === 'Technician' && item.status !== 'Completed' && (
                                    <select
                                        onChange={(e) => handleUpdateStatus(item._id, e.target.value)}
                                        value={item.status}
                                        style={{ background: 'rgba(0,0,0,0.3)', color: 'white', border: '1px solid var(--card-border)', padding: '5px', borderRadius: '4px' }}
                                    >
                                        <option value="Assigned">Assigné</option>
                                        <option value="In Progress">En cours</option>
                                        <option value="Completed">Terminé</option>
                                    </select>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {interventions.length === 0 && (
                <div style={{ textAlign: 'center', padding: '100px', color: 'var(--text-secondary)' }}>
                    Aucune intervention trouvée.
                </div>
            )}
        </div>
    );
};

export default Interventions;
