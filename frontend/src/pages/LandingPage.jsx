import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';
import logoSvg from '../assets/logo_transparent.svg';

const LandingPage = () => {
    return (
        <div className="landing-container">
            <div className="scanline"></div>
            <nav className="landing-nav">
                <Link to="/">
                    <img src={logoSvg} alt="FIXTRONIX" style={{ height: '35px' }} />
                </Link>
                <Link to="/login" className="btn-login">Se Connecter</Link>
            </nav>

            <header className="hero-section">
                <div className="hero-content">
                    <div className="badge" style={{
                        display: 'inline-block',
                        padding: '5px 12px',
                        borderRadius: '20px',
                        background: 'rgba(0, 174, 239, 0.1)',
                        color: 'var(--primary)',
                        fontSize: '0.8rem',
                        fontWeight: 'bold',
                        marginBottom: '20px',
                        border: '1px solid var(--primary-glow)'
                    }}>SYSTEM STATUS: OPERATIONAL</div>
                    <h1>Expertise en <span>Maintenance</span> Industrielle.</h1>
                    <p>
                        Diagnostic de précision, maintenance préventive et réparation
                        experte de vos machines et composants électroniques.
                    </p>
                    <div className="hero-btns">
                        <Link to="/login" className="btn-primary">Accéder à la Plateforme</Link>
                        <button className="btn-outline">Nos Services</button>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="glass main-card" style={{ padding: '20px' }}>
                        <div className="card-header" style={{ display: 'flex', gap: '5px', marginBottom: '15px' }}>
                            <div className="dot" style={{ background: '#ff5f57', width: '10px', height: '10px', borderRadius: '50%' }}></div>
                            <div className="dot" style={{ background: '#ffbd2e', width: '10px', height: '10px', borderRadius: '50%' }}></div>
                            <div className="dot" style={{ background: '#27c93f', width: '10px', height: '10px', borderRadius: '50%' }}></div>
                        </div>
                        <div className="skeleton-line title" style={{ height: '20px', background: 'rgba(255,255,255,0.1)', marginBottom: '10px', width: '60%' }}></div>
                        <div className="skeleton-line" style={{ height: '12px', background: 'rgba(255,255,255,0.1)', marginBottom: '10px' }}></div>
                        <div className="skeleton-line" style={{ height: '12px', background: 'rgba(255,255,255,0.1)', marginBottom: '10px' }}></div>
                        <div className="skeleton-line short" style={{ height: '12px', background: 'rgba(255,255,255,0.1)', width: '40%' }}></div>
                        <div className="stats-row" style={{ display: 'flex', gap: '20px', marginTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '15px' }}>
                            <div className="stat-item">
                                <div className="stat-value" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>98%</div>
                                <div className="stat-label" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Uptime</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-value" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>150+</div>
                                <div className="stat-label" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Missions</div>
                            </div>
                        </div>
                    </div>
                    <div className="floating-circle c1"></div>
                    <div className="floating-circle c2"></div>
                </div>
            </header>

            <div className="marquee-container">
                <div className="marquee-content">
                    <span>SIEMENS</span> <span>SCHNEIDER ELECTRIC</span> <span>ABB</span> <span>FANUC</span> <span>KUKA</span> <span>YASKAWA</span> <span>ROCKWELL</span> <span>MITSUBISHI</span>
                    <span>SIEMENS</span> <span>SCHNEIDER ELECTRIC</span> <span>ABB</span> <span>FANUC</span> <span>KUKA</span> <span>YASKAWA</span> <span>ROCKWELL</span> <span>MITSUBISHI</span>
                </div>
            </div>

            <section className="features-grid">
                <div className="glass feature-card">
                    <div className="icon">🔍</div>
                    <h3>Diagnostic Avancé</h3>
                    <p>Analyse approfondie des circuits et identification précise des composants défaillants.</p>
                </div>
                <div className="glass feature-card">
                    <div className="icon">🛠️</div>
                    <h3>Réparation Expert</h3>
                    <p>Intervention immédiate sur site ou en atelier par des techniciens certifiés.</p>
                </div>
                <div className="glass feature-card">
                    <div className="icon">📈</div>
                    <h3>Suivi de Performance</h3>
                    <p>Rapports détaillés et optimisation du cycle de vie de vos équipements industriels.</p>
                </div>
            </section>

            <footer className="landing-footer">
                <p>&copy; 2024 FIX TRONIX. Excellence en Maintenance & Réparation Industrielle.</p>
            </footer>
        </div>
    );
};

export default LandingPage;
