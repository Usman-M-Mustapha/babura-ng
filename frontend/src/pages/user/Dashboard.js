import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import UserTransactions from './Transactions';
import UserLoans from './Loans';
import UserServices from './Services';
import UserTerminals from './Terminals';
import UserProfile from './Profile';

const UserDashboard = () => {
  const [userStats] = useState({
    totalTransactions: 450,
    totalProfit: 45000,
    activeLloans: 3,
    terminalCount: 2
  });

  return (
    <Routes>
      <Route index element={<DashboardHome stats={userStats} />} />
      <Route path="transactions" element={<UserTransactions />} />
      <Route path="loans" element={<UserLoans />} />
      <Route path="services" element={<UserServices />} />
      <Route path="terminals" element={<UserTerminals />} />
      <Route path="profile" element={<UserProfile />} />
    </Routes>
  );
};

const DashboardHome = ({ stats }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 text-gray-900">User Dashboard</h2>
      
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
          title="My Terminals"
          value={stats.terminalCount}
          color="bg-purple-500"
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-gray-900">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <ActionButton label="Record Transaction" />
          <ActionButton label="Request Loan" />
          <ActionButton label="View Services" />
          <ActionButton label="Check Terminals" />
          <ActionButton label="View History" />
          <ActionButton label="Update Profile" />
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

export default UserDashboard;