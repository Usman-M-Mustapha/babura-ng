import React, { useState } from 'react';

const Services = () => {
  const [services] = useState([
    { id: 1, name: 'Terminal Setup', description: 'Initial setup of terminals', price: 5000, purchased: true },
    { id: 2, name: 'Support', description: '24/7 Customer support', price: 2000, purchased: false },
    { id: 3, name: 'Premium Analytics', description: 'Advanced reporting tools', price: 3500, purchased: true },
  ]);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 text-gray-900">Available Services</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <div key={s.id} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition">
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 text-gray-900">{s.name}</h3>
              <p className="text-gray-600 mb-4">{s.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-blue-600">₦{s.price.toLocaleString()}</span>
                <button className={`px-4 py-2 rounded font-medium transition ${
                  s.purchased 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}>
                  {s.purchased ? 'Subscribed' : 'Subscribe'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;