import React, { useState, useEffect, useContext } from 'react';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { Plus, Package, CheckCircle, XCircle, Trash2 } from 'lucide-react';

const Orders = () => {
    const { user } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [stockItems, setStockItems] = useState([]);
    // orderLines: [{itemId, itemName, quantity}]
    const [orderLines, setOrderLines] = useState([{ itemId: '', quantity: 1 }]);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const fetchOrders = async () => {
        try {
            const res = await api.get('/orders');
            setOrders(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const fetchStock = async () => {
        try {
            const res = await api.get('/stock');
            setStockItems(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchOrders();
        fetchStock();
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending': return 'var(--warning)';
            case 'Validated': return 'var(--success)';
            case 'Rejected': return 'var(--danger)';
            default: return 'var(--text-secondary)';
        }
    };

    const handleLineChange = (index, field, value) => {
        const updated = [...orderLines];
        updated[index][field] = field === 'quantity' ? parseInt(value) || 1 : value;
        setOrderLines(updated);
    };

    const addLine = () => {
        setOrderLines([...orderLines, { itemId: '', quantity: 1 }]);
    };

    const removeLine = (index) => {
        if (orderLines.length === 1) return;
        setOrderLines(orderLines.filter((_, i) => i !== index));
    };

    const handleSubmitOrder = async (e) => {
        e.preventDefault();
        setError('');
        const lines = orderLines.filter(l => l.itemId && l.quantity > 0);
        if (lines.length === 0) {
            setError('Veuillez sélectionner au moins un article.');
            return;
        }
        const items = lines.map(l => ({ item: l.itemId, quantity: l.quantity }));
        setSubmitting(true);
        try {
            await api.post('/orders', { items });
            setShowModal(false);
            setOrderLines([{ itemId: '', quantity: 1 }]);
            fetchOrders();
        } catch (err) {
            setError(err.response?.data?.msg || 'Erreur lors de la création de la commande.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleValidateOrder = async (id, status) => {
        try {
            await api.put(`/orders/${id}`, { status });
            fetchOrders();
        } catch (err) {
            alert('Erreur lors de la mise à jour du statut.');
        }
    };

    const inputStyle = {
        width: '100%', padding: '10px', borderRadius: '8px',
        border: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.05)', color: 'white'
    };

    return (
        <div className="orders-page">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h1>Commandes de Pièces</h1>
                {(user?.role === 'Technician' || user?.role === 'Manager') && (
                    <button
                        className="btn-primary"
                        style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                        onClick={() => setShowModal(true)}
                    >
                        <Plus size={20} /> Nouvelle Demande
                    </button>
                )}
            </div>

            {/* Modal */}
            {showModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center',
                    alignItems: 'center', zIndex: 1000, backdropFilter: 'blur(5px)'
                }}>
                    <div className="glass" style={{ width: '500px', padding: '30px', maxHeight: '90vh', overflowY: 'auto' }}>
                        <h2 style={{ marginBottom: '20px' }}>Nouvelle Demande de Pièces</h2>
                        <form onSubmit={handleSubmitOrder}>
                            {orderLines.map((line, index) => (
                                <div key={index} style={{ display: 'flex', gap: '10px', marginBottom: '12px', alignItems: 'center' }}>
                                    <select
                                        required
                                        style={{ ...inputStyle, flex: 2 }}
                                        value={line.itemId}
                                        onChange={(e) => handleLineChange(index, 'itemId', e.target.value)}
                                    >
                                        <option value="" style={{ background: '#121417' }}>Sélectionner un article</option>
                                        {stockItems.map(s => (
                                            <option key={s._id} value={s._id} style={{ background: '#121417' }}>
                                                {s.itemName} (Stock: {s.quantity})
                                            </option>
                                        ))}
                                    </select>
                                    <input
                                        type="number"
                                        min="1"
                                        required
                                        style={{ ...inputStyle, flex: 1 }}
                                        value={line.quantity}
                                        onChange={(e) => handleLineChange(index, 'quantity', e.target.value)}
                                        placeholder="Qté"
                                    />
                                    <button type="button" onClick={() => removeLine(index)}
                                        style={{ background: 'transparent', border: 'none', color: 'var(--danger)', cursor: 'pointer', padding: '5px' }}>
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            ))}

                            <button type="button" onClick={addLine}
                                style={{ background: 'transparent', border: '1px dashed var(--card-border)', color: 'var(--text-secondary)', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', marginBottom: '20px', width: '100%' }}>
                                + Ajouter un article
                            </button>

                            {error && <div style={{ color: 'var(--danger)', marginBottom: '15px', fontSize: '0.9rem' }}>{error}</div>}

                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button type="submit" className="btn-primary" style={{ flex: 1 }} disabled={submitting}>
                                    {submitting ? 'Envoi...' : 'Soumettre la Demande'}
                                </button>
                                <button type="button" onClick={() => { setShowModal(false); setError(''); setOrderLines([{ itemId: '', quantity: 1 }]); }}
                                    style={{ flex: 1, padding: '10px', borderRadius: '12px', border: '1px solid var(--card-border)', background: 'transparent', color: 'white', cursor: 'pointer' }}>
                                    Annuler
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="glass" style={{ overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.05)' }}>
                            <th style={{ padding: '20px' }}>Commande ID</th>
                            <th style={{ padding: '20px' }}>Demandé par</th>
                            <th style={{ padding: '20px' }}>Articles</th>
                            <th style={{ padding: '20px' }}>Statut</th>
                            {user?.role === 'Manager' && <th style={{ padding: '20px' }}>Actions</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {orders.length > 0 ? orders.map(order => (
                            <tr key={order._id} style={{ borderBottom: '1px solid var(--card-border)' }}>
                                <td style={{ padding: '20px' }}>#{order._id.slice(-6).toUpperCase()}</td>
                                <td style={{ padding: '20px' }}>{order.requestedBy?.name || 'N/A'}</td>
                                <td style={{ padding: '20px' }}>
                                    {order.items.map((oi, i) => (
                                        <div key={i} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                            {oi.item?.itemName || 'Article supprimé'} × {oi.quantity}
                                        </div>
                                    ))}
                                </td>
                                <td style={{ padding: '20px' }}>
                                    <span style={{
                                        color: getStatusColor(order.status),
                                        fontWeight: 'bold',
                                        background: `${getStatusColor(order.status)}15`,
                                        padding: '4px 10px',
                                        borderRadius: '20px',
                                        fontSize: '0.85rem'
                                    }}>
                                        {order.status}
                                    </span>
                                </td>
                                {user?.role === 'Manager' && (
                                    <td style={{ padding: '20px' }}>
                                        {order.status === 'Pending' && (
                                            <div style={{ display: 'flex', gap: '8px' }}>
                                                <button
                                                    onClick={() => handleValidateOrder(order._id, 'Validated')}
                                                    title="Valider"
                                                    style={{ background: 'rgba(0,230,118,0.1)', border: '1px solid var(--success)', color: 'var(--success)', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem' }}
                                                >
                                                    <CheckCircle size={14} /> Valider
                                                </button>
                                                <button
                                                    onClick={() => handleValidateOrder(order._id, 'Rejected')}
                                                    title="Rejeter"
                                                    style={{ background: 'rgba(255,77,77,0.1)', border: '1px solid var(--danger)', color: 'var(--danger)', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem' }}
                                                >
                                                    <XCircle size={14} /> Rejeter
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                )}
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="5" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                    {loading ? 'Chargement...' : 'Aucune commande trouvée.'}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Orders;
