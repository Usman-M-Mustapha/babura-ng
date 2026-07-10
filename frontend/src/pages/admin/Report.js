import React from 'react';

const Report = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 text-gray-900">Reports</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold mb-4 text-gray-900">Monthly Report</h3>
          <p className="text-gray-600 mb-4">Generate and view monthly transaction and profit reports</p>
          <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition">
            Generate Report
          </button>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold mb-4 text-gray-900">Settlement History</h3>
          <p className="text-gray-600 mb-4">View all settled loans and transactions</p>
          <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition">
            View History
          </button>
        </div>
      </div>
    </div>
  );
};

export default Report;