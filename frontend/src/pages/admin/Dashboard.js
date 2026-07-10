import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '../../components/Layout';
import Transactions from './Transactions';
import Loans from './Loans';
import Terminals from './Terminals';
import Services from './Services';
import Users from './Users';
import Trash from './Trash';
import Report from './Report';

const AdminDashboard = () => {
  const [dashboardStats] = useState({
    totalTransactions: 1250,
    totalProfit: 125000,
    activeLloans: 45,
    totalTerminals: 89
  });

  return (
    <Routes>
      <Route index element={<DashboardHome stats={dashboardStats} />} />
      <Route path="transactions" element={<Transactions />} />
      <Route path="loans" element={<Loans />} />
      <Route path="terminals" element={<Terminals />} />
      <Route path="services" element={<Services />} />
      <Route path="users" element={<Users />} />
      <Route path="trash" element={<Trash />} />
      <Route path="report" element={<Report />} />
    </Routes>
  );
};

const DashboardHome = ({ stats }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 text-gray-900">Admin Dashboard</h2>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Transactions"
          value={stats.totalTransactions}
          color="bg-blue-500"
        />
        <StatCard
          title="Total Profit"
          value={`₦${stats.totalProfit.toLocaleString()}`}
          color="bg-green-500"
        />
        <StatCard
          title="Active Loans"
          value={stats.activeLloans}
          color="bg-yellow-500"
        />
        <StatCard
          title="Total Terminals"
          value={stats.totalTerminals}
          color="bg-purple-500"
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-gray-900">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <ActionButton label="Add Transaction" />
          <ActionButton label="Add Loan" />
          <ActionButton label="Add Terminal" />
          <ActionButton label="Add Service" />
          <ActionButton label="Add Admin" />
          <ActionButton label="View Report" />
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, color }) => {
  return (
    <div className={`${color} text-white rounded-lg shadow p-6`}>
      <h3 className="text-gray-100 text-sm font-medium">{title}</h3>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
};

const ActionButton = ({ label }) => {
  return (
    <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition">
      {label}
    </button>
  );
};

export default AdminDashboard;