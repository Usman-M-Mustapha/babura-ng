import React, { useState } from 'react';

const Terminals = () => {
  const [terminals] = useState([
    { id: 1, serialNo: 'T001', status: 'Active', location: 'Lagos', lastTransaction: '2024-01-15' },
    { id: 2, serialNo: 'T002', status: 'Active', location: 'Abuja', lastTransaction: '2024-01-14' },
  ]);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">My Terminals</h2>
        <button className="px-6 py-2 bg-blue-600 text-white font-bold rounded hover:bg-blue-700 transition">
          Add Terminal
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">ID</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Serial No.</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Location</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Status</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Last Transaction</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {terminals.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">{t.id}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{t.serialNo}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{t.location}</td>
                <td className="px-6 py-4 text-sm">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {t.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{t.lastTransaction}</td>
                <td className="px-6 py-4 text-sm space-x-2">
                  <button className="text-blue-600 hover:text-blue-800 font-medium">View Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Terminals;