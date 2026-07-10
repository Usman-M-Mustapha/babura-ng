import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700">
      {/* Navigation */}
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-yellow-400 rounded flex items-center justify-center font-bold">
                B
              </div>
              <span className="text-xl font-bold text-gray-900">Babura.ng</span>
            </div>
            <div className="flex space-x-8">
              <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">
                Home
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-blue-600 font-medium">
                Contact
              </Link>
              <Link to="/login" className="text-gray-700 hover:text-blue-600 font-medium">
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Enterprise Management System
          </h1>
          <p className="text-xl text-blue-100 mb-8">
            Streamline your business operations with our comprehensive management solution
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/login"
              className="px-8 py-3 bg-white text-blue-600 font-bold rounded hover:bg-gray-100 transition"
            >
              Get Started
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3 border-2 border-white text-white font-bold rounded hover:bg-white hover:text-blue-600 transition"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-900">Transaction Management</h3>
              <p className="text-gray-600">Track and manage all your business transactions efficiently</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-900">Loan Management</h3>
              <p className="text-gray-600">Manage cash loans with automated settlement tracking</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-900">Terminal Control</h3>
              <p className="text-gray-600">Manage multiple terminals and reassign operators easily</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;