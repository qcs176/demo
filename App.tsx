
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Budget from './pages/Budget';
import Profile from './pages/Profile';
import AccountSettings from './pages/AccountSettings';
import SecurityPrivacy from './pages/SecurityPrivacy';
import AddTransaction from './pages/AddTransaction';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/budget" element={<Budget />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/account" element={<AccountSettings />} />
        <Route path="/profile/security" element={<SecurityPrivacy />} />
        <Route path="/add-transaction" element={<AddTransaction />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
