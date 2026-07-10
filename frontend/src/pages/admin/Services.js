import React from 'react';

const Services = () => {
  const [services] = useState([
    { id: 1, name: 'Terminal Setup', description: 'Initial setup of terminals', price: 5000 },
    { id: 2, name: 'Support', description: '24/7 Customer support', price: 2000 },
  ]);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Services</h2>
        <button className="px-6 py-2 bg-blue-600 text-white font-bold rounded hover:bg-blue-700 transition">
          Add Service
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">ID</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Service Name</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Description</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Price</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {services.map((s) => (
              <tr key={s.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">{s.id}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{s.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{s.description}</td>
                <td className="px-6 py-4 text-sm text-gray-900">₦{s.price.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm space-x-2">
                  <button className="text-blue-600 hover:text-blue-800 font-medium">Edit</button>
                  <button className="text-red-600 hover:text-red-800 font-medium">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const [services] = React.useState([
  { id: 1, name: 'Terminal Setup', description: 'Initial setup of terminals', price: 5000 },
  { id: 2, name: 'Support', description: '24/7 Customer support', price: 2000 },
]);

export default Services;