import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = ({ userType }) => {
  const adminMenuItems = [
    { label: 'Dashboard', path: '/admin' },
    { label: 'Report', path: '/admin/report' },
    { label: 'Transaction(s)', path: '/admin/transactions' },
    { label: 'Cash Loans', path: '/admin/loans' },
    { label: 'Terminal(s)', path: '/admin/terminals' },
    { label: 'Service(s)', path: '/admin/services' },
    { label: 'Admin', path: '/admin/users' },
    { label: 'Trash', path: '/admin/trash' },
  ];

  const userMenuItems = [
    { label: 'Dashboard', path: '/user' },
    { label: 'Transactions', path: '/user/transactions' },
    { label: 'Loans', path: '/user/loans' },
    { label: 'Services', path: '/user/services' },
    { label: 'Terminals', path: '/user/terminals' },
    { label: 'Profile', path: '/user/profile' },
  ];

  const menuItems = userType === 'admin' ? adminMenuItems : userMenuItems;

  return (
    <aside className="w-64 bg-gray-800 text-white flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <div className="w-12 h-12 bg-yellow-400 rounded flex items-center justify-center font-bold text-gray-800">
          B
        </div>
        <h1 className="mt-3 text-xl font-bold">Babura.ng</h1>
      </div>
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                to={item.path}
                className="block px-4 py-2 rounded hover:bg-gray-700 transition"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t border-gray-700">
        <button className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 rounded transition">
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;