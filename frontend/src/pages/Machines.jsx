import React, { useState, useEffect } from 'react';
import api from '../api';
import { Settings, Plus, Cpu, Info } from 'lucide-react';

const Machines = () => {
    const [machines, setMachines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [newMachine, setNewMachine] = useState({ model: '', serialNumber: '' });

    const fetchMachines = async () => {
        try {
            const res = await api.get('/machines');
            setMachines(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMachines();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/machines', newMachine);
            setShowModal(false);
            setNewMachine({ model: '', serialNumber: '' });
            fetchMachines();
        } catch (err) {
            alert(err.response?.data?.msg || 'Error adding machine');
        }
    };

    return (
        <div className="machines-page">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h1>Gestion des Machines</h1>
                <button
                    className="btn-primary"
                    style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                    onClick={() => setShowModal(true)}
                >
                    <Plus size={20} /> Ajouter une Machine
                </button>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="modal-overlay" style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center',
                    alignItems: 'center', zIndex: 1000, backdropFilter: 'blur(5px)'
                }}>
                    <div className="glass" style={{ width: '400px', padding: '30px' }}>
                        <h2 style={{ marginBottom: '20px' }}>Nouvelle Machine</h2>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', marginBottom: '5px' }}>Modèle</label>
                                <input
                                    type="text"
                                    required
                                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                                    value={newMachine.model}
                                    onChange={(e) => setNewMachine({ ...newMachine, model: e.target.value })}
                                />
                            </div>
                            <div style={{ marginBottom: '25px' }}>
                                <label style={{ display: 'block', marginBottom: '5px' }}>Numéro de Série</label>
                                <input
                                    type="text"
                                    required
                                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                                    value={newMachine.serialNumber}
                                    onChange={(e) => setNewMachine({ ...newMachine, serialNumber: e.target.value })}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Enregistrer</button>
                                <button type="button" onClick={() => setShowModal(false)} style={{
                                    flex: 1, padding: '10px', borderRadius: '12px', border: '1px solid var(--card-border)', background: 'transparent', color: 'white', cursor: 'pointer'
                                }}>Annuler</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                {machines.length > 0 ? machines.map(machine => (
                    <div key={machine._id} className="glass" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                            <div style={{ padding: '10px', borderRadius: '12px', background: 'rgba(14, 165, 233, 0.1)' }}>
                                <Cpu color="var(--primary)" size={24} />
                            </div>
                            <div>
                                <h3 style={{ margin: 0 }}>{machine.model}</h3>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>SN: {machine.serialNumber}</p>
                            </div>
                        </div>
                        <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '15px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Statut</span>
                                <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>Opérationnel</span>
                            </div>
                        </div>
                    </div>
                )) : (
                    <div className="glass" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)', gridColumn: '1 / -1' }}>
                        {loading ? 'Chargement...' : 'Aucune machine trouvée.'}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Machines;
