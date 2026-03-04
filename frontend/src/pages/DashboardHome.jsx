import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';

const DashboardHome = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState({ interventions: 0, orders: 0, stock: 'Optimal' });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [intRes, ordRes, stRes] = await Promise.all([
                    api.get('/interventions'),
                    api.get('/orders'),
                    api.get('/stock')
                ]);

                const lowStock = stRes.data.some(item => item.quantity <= item.minimumThreshold);

                setStats({
                    interventions: intRes.data.filter(i => i.status !== 'Completed').length,
                    orders: ordRes.data.filter(o => o.status === 'Pending').length,
                    stock: lowStock ? 'Réapprovisionner' : 'Optimal'
                });
            } catch (err) {
                console.error(err);
            }
        };
        fetchStats();
    }, []);

    return (
        <div>
            <header style={{ marginBottom: '30px' }}>
                <h1>Bienvenue, {user?.name}</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Voici un aperçu de l'activité aujourd'hui.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px' }}>
                <div className="glass" style={{ padding: '24px' }}>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Interventions actives</div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', marginTop: '10px', color: 'var(--primary)' }}>{stats.interventions}</div>
                </div>
                <div className="glass" style={{ padding: '24px' }}>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Commandes en attente</div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', marginTop: '10px', color: 'var(--warning)' }}>{stats.orders}</div>
                </div>
                <div className="glass" style={{ padding: '24px' }}>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Niveau du Stock</div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', marginTop: '10px', color: stats.stock === 'Optimal' ? 'var(--success)' : 'var(--danger)' }}>{stats.stock}</div>
                </div>
            </div>

            <div className="glass" style={{ padding: '30px' }}>
                <h3>Activités Récentes</h3>
                <div style={{ marginTop: '20px', color: 'var(--text-secondary)' }}>
                    <p>Aucune activité récente à afficher.</p>
                </div>
            </div>
        </div>
    );
};

export default DashboardHome;
