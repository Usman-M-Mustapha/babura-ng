import React, { useState } from 'react';

const Loans = () => {
  const [loans] = useState([
    { id: 1, amount: 20000, date: '2024-01-10', status: 'Active', dueDate: '2024-02-10', loanOfficer: 'Admin A' },
    { id: 2, amount: 15000, date: '2024-01-05', status: 'Settled', dueDate: '2024-02-05', loanOfficer: 'Admin B' },
  ]);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">My Loans</h2>
        <button className="px-6 py-2 bg-blue-600 text-white font-bold rounded hover:bg-blue-700 transition">
          Request Loan
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">ID</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Amount</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Status</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Due Date</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Loan Officer</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loans.map((l) => (
              <tr key={l.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">{l.id}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">₦{l.amount.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    l.status === 'Active' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {l.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{l.dueDate}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{l.loanOfficer}</td>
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

export default Loans;