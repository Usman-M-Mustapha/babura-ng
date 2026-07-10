import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/public/Home';
import Contact from './pages/public/Contact';
import Login from './pages/public/Login';
import AdminDashboard from './pages/admin/Dashboard';
import UserDashboard from './pages/user/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />

        {/* Admin Routes */}
        <Route path="/admin/*" element={<Layout userType="admin"><AdminDashboard /></Layout>} />

        {/* User Routes */}
        <Route path="/user/*" element={<Layout userType="user"><UserDashboard /></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;