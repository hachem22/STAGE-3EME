import React, { useState, useEffect } from 'react';
import api from '../api';
import { Users as UsersIcon, UserPlus, Mail, Shield } from 'lucide-react';

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'Technician' });

    const fetchUsers = async () => {
        try {
            const res = await api.get('/auth/all');
            setUsers(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/auth/register', newUser);
            setShowModal(false);
            setNewUser({ name: '', email: '', password: '', role: 'Technician' });
            fetchUsers();
        } catch (err) {
            alert(err.response?.data?.msg || 'Error creating user');
        }
    };

    return (
        <div className="users-page">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h1>Gestion des Utilisateurs</h1>
                <button
                    className="btn-primary"
                    style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                    onClick={() => setShowModal(true)}
                >
                    <UserPlus size={20} /> Ajouter un Utilisateur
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
                        <h2 style={{ marginBottom: '20px' }}>Nouveau Utilisateur</h2>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', marginBottom: '5px' }}>Nom</label>
                                <input
                                    type="text"
                                    required
                                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                                    value={newUser.name}
                                    onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                                />
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', marginBottom: '5px' }}>Email</label>
                                <input
                                    type="email"
                                    required
                                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                                    value={newUser.email}
                                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                                />
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', marginBottom: '5px' }}>Mot de passe</label>
                                <input
                                    type="password"
                                    required
                                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                                    value={newUser.password}
                                    onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                                />
                            </div>
                            <div style={{ marginBottom: '25px' }}>
                                <label style={{ display: 'block', marginBottom: '5px' }}>Rôle</label>
                                <select
                                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                                    value={newUser.role}
                                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                                >
                                    <option value="Technician" style={{ background: '#0f172a' }}>Technicien</option>
                                    <option value="Manager" style={{ background: '#0f172a' }}>Manager</option>
                                    <option value="Admin" style={{ background: '#0f172a' }}>Admin</option>
                                </select>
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

            <div className="glass" style={{ overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.05)' }}>
                            <th style={{ padding: '20px' }}>Utilisateur</th>
                            <th style={{ padding: '20px' }}>Email</th>
                            <th style={{ padding: '20px' }}>Rôle</th>
                            <th style={{ padding: '20px' }}>Statut</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.length > 0 ? users.map(user => (
                            <tr key={user._id} style={{ borderBottom: '1px solid var(--card-border)' }}>
                                <td style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold' }}>
                                        {user.name[0]}
                                    </div>
                                    {user.name}
                                </td>
                                <td style={{ padding: '20px' }}>{user.email}</td>
                                <td style={{ padding: '20px' }}>
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                                        <Shield size={14} color="var(--primary)" /> {user.role}
                                    </span>
                                </td>
                                <td style={{ padding: '20px' }}>
                                    <span style={{ color: 'var(--success)' }}>Actif</span>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="4" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                    Chargement des utilisateurs ou aucun utilisateur trouvé.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Users;
