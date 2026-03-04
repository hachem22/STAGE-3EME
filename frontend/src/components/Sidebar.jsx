import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import {
    LayoutDashboard,
    Users,
    Settings,
    LogOut,
    Hammer,
    Wrench,
    Package,
    ShoppingCart
} from 'lucide-react';
import logoSvg from '../assets/logo_transparent.svg';

const Sidebar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const links = [
        { name: 'Tableau de bord', path: '/dashboard', icon: <LayoutDashboard size={20} />, roles: ['Admin', 'Manager', 'Technician'] },
        { name: 'Utilisateurs', path: '/users', icon: <Users size={20} />, roles: ['Admin'] },
        { name: 'Machines', path: '/machines', icon: <Settings size={20} />, roles: ['Admin', 'Manager'] },
        { name: 'Interventions', path: '/interventions', icon: <Wrench size={20} />, roles: ['Manager', 'Technician'] },
        { name: 'Stock', path: '/stock', icon: <Package size={20} />, roles: ['Admin', 'Manager'] },
        { name: 'Missions', path: '/missions', icon: <Wrench size={20} />, roles: ['Technician'] },
        { name: 'Payroll', path: '/payroll', icon: <Users size={20} />, roles: ['Manager'] },
        { name: 'Commandes', path: '/orders', icon: <ShoppingCart size={20} />, roles: ['Manager', 'Technician'] },
    ];

    const filteredLinks = links.filter(link => user && link.roles.includes(user.role));

    return (
        <aside className="glass" style={{ width: '280px', height: '90vh', margin: '20px', padding: '20px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '20px 0', borderBottom: '1px solid var(--card-border)', marginBottom: '20px', textAlign: 'center' }}>
                <img src={logoSvg} alt="FIXTRONIX" style={{ height: '30px' }} />
            </div>

            <nav style={{ flex: 1 }}>
                {filteredLinks.map(link => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 16px',
                            borderRadius: '12px',
                            marginBottom: '8px',
                            color: isActive ? 'white' : 'var(--text-secondary)',
                            background: isActive ? 'rgba(14, 165, 233, 0.2)' : 'transparent',
                            transition: 'all 0.3s'
                        })}
                    >
                        {link.icon} {link.name}
                    </NavLink>
                ))}
            </nav>

            <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold' }}>
                        {user?.name?.[0]}
                    </div>
                    <div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{user?.name}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{user?.role}</div>
                    </div>
                </div>
                <button onClick={handleLogout} className="btn-primary" style={{ width: '100%', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                    <LogOut size={18} /> Déconnexion
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
