import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import LandingPage from './pages/LandingPage';
import DashboardLayout from './components/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import Interventions from './pages/Interventions';
import Stock from './pages/Stock';
import TechnicianMissions from './pages/TechnicianMissions';
import PayrollReport from './pages/PayrollReport';
import Users from './pages/Users';
import Machines from './pages/Machines';
import Orders from './pages/Orders';

function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/login" element={<Login />} />
                    <Route element={<DashboardLayout />}>
                        <Route path="/dashboard" element={<DashboardHome />} />
                        <Route path="/interventions" element={<Interventions />} />
                        <Route path="/missions" element={<TechnicianMissions />} />
                        <Route path="/payroll" element={<PayrollReport />} />
                        <Route path="/stock" element={<Stock />} />
                        <Route path="/users" element={<Users />} />
                        <Route path="/machines" element={<Machines />} />
                        <Route path="/orders" element={<Orders />} />
                        <Route path="*" element={<Navigate to="/dashboard" />} />
                    </Route>
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
