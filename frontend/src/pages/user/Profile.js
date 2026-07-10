import React, { useState } from 'react';

const Profile = () => {
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john@babura.ng',
    phone: '+234 (0) 810 XXX XXXX',
    businessName: 'John\'s Business',
    location: 'Lagos, Nigeria',
    memberSince: '2024-01-01'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(profile);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setProfile(editData);
    setIsEditing(false);
  };

  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 text-gray-900">My Profile</h2>

      <div className="bg-white rounded-lg shadow">
        <div className="p-8">
          {isEditing ? (
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={editData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={editData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={editData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Business Name</label>
                  <input
                    type="text"
                    name="businessName"
                    value={editData.businessName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Location</label>
                  <input
                    type="text"
                    name="location"
                    value={editData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>
              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={handleSave}
                  className="px-6 py-2 bg-green-600 text-white font-bold rounded hover:bg-green-700 transition"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-2 bg-gray-400 text-white font-bold rounded hover:bg-gray-500 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-gray-600 font-medium mb-2">Full Name</label>
                  <p className="text-xl text-gray-900">{profile.name}</p>
                </div>
                <div>
                  <label className="block text-gray-600 font-medium mb-2">Email</label>
                  <p className="text-xl text-gray-900">{profile.email}</p>
                </div>
                <div>
                  <label className="block text-gray-600 font-medium mb-2">Phone</label>
                  <p className="text-xl text-gray-900">{profile.phone}</p>
                </div>
                <div>
                  <label className="block text-gray-600 font-medium mb-2">Business Name</label>
                  <p className="text-xl text-gray-900">{profile.businessName}</p>
                </div>
                <div>
                  <label className="block text-gray-600 font-medium mb-2">Location</label>
                  <p className="text-xl text-gray-900">{profile.location}</p>
                </div>
                <div>
                  <label className="block text-gray-600 font-medium mb-2">Member Since</label>
                  <p className="text-xl text-gray-900">{profile.memberSince}</p>
                </div>
              </div>
              <button
                onClick={handleEdit}
                className="px-6 py-2 bg-blue-600 text-white font-bold rounded hover:bg-blue-700 transition"
              >
                Edit Profile
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;