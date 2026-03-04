import React, { useState, useEffect, useContext } from 'react';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { Plus, Package } from 'lucide-react';

const Stock = () => {
    const { user } = useContext(AuthContext);
    const [stock, setStock] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [newItem, setNewItem] = useState({ itemName: '', quantity: 0, minimumThreshold: 0 });

    const fetchStock = async () => {
        try {
            const res = await api.get('/stock');
            setStock(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStock();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/stock', newItem);
            setShowModal(false);
            setNewItem({ itemName: '', quantity: 0, minimumThreshold: 0 });
            fetchStock();
        } catch (err) {
            alert(err.response?.data?.msg || 'Error adding stock');
        }
    };

    return (
        <div className="stock-page">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h1>Gestion du Stock</h1>
                {(user.role === 'Admin' || user.role === 'Manager') && (
                    <button
                        className="btn-primary"
                        style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                        onClick={() => setShowModal(true)}
                    >
                        <Plus size={20} /> Ajouter un article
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
                    <div className="glass" style={{ width: '400px', padding: '30px' }}>
                        <h2 style={{ marginBottom: '20px' }}>Nouveau Article</h2>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', marginBottom: '5px' }}>Nom de l'article</label>
                                <input
                                    type="text"
                                    required
                                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                                    value={newItem.itemName}
                                    onChange={(e) => setNewItem({ ...newItem, itemName: e.target.value })}
                                />
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', marginBottom: '5px' }}>Quantité</label>
                                <input
                                    type="number"
                                    required
                                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                                    value={newItem.quantity}
                                    onChange={(e) => setNewItem({ ...newItem, quantity: parseInt(e.target.value) })}
                                />
                            </div>
                            <div style={{ marginBottom: '25px' }}>
                                <label style={{ display: 'block', marginBottom: '5px' }}>Seuil Minimal</label>
                                <input
                                    type="number"
                                    required
                                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                                    value={newItem.minimumThreshold}
                                    onChange={(e) => setNewItem({ ...newItem, minimumThreshold: parseInt(e.target.value) })}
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

            <div className="glass" style={{ overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.05)' }}>
                            <th style={{ padding: '20px' }}>Article</th>
                            <th style={{ padding: '20px' }}>Quantité</th>
                            <th style={{ padding: '20px' }}>Seuil minimal</th>
                            <th style={{ padding: '20px' }}>Statut</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stock.map(item => (
                            <tr key={item._id} style={{ borderBottom: '1px solid var(--card-border)' }}>
                                <td style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Package size={20} color="var(--primary)" /> {item.itemName}
                                </td>
                                <td style={{ padding: '20px' }}>{item.quantity}</td>
                                <td style={{ padding: '20px' }}>{item.minimumThreshold}</td>
                                <td style={{ padding: '20px' }}>
                                    {item.quantity <= item.minimumThreshold ? (
                                        <span style={{ color: 'var(--danger)', fontWeight: 'bold' }}>Réapprovisionner</span>
                                    ) : (
                                        <span style={{ color: 'var(--success)' }}>En stock</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {stock.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '50px', color: 'var(--text-secondary)' }}>
                        Aucun article en stock.
                    </div>
                )}
            </div>
        </div>
    );
};

export default Stock;
