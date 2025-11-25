import React, { useState } from 'react';

const RecruiterProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [companyData, setCompanyData] = useState({
    name: 'Tech Solutions Inc.',
    industry: 'Information Technology',
    location: 'Mumbai, India',
    size: '100-500 employees',
    description: 'Leading technology company focused on innovative solutions and digital transformation.',
    website: 'https://techsolutions.com',
    email: 'hr@techsolutions.com',
    phone: '+91 22 1234 5678'
  });

  const handleInputChange = (field, value) => {
    setCompanyData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    setIsEditing(false);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleEdit = () => {
    setIsEditing(true);
    setIsSaved(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-purple-600 rounded-3xl p-8 mb-8 text-white">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold mb-4">Company Profile</h1>
              <p className="text-xl">Manage your company information and settings</p>
            </div>
            <div className="flex items-center space-x-2">
              {isSaved && (
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm">
                  Saved!
                </span>
              )}
              {!isEditing ? (
                <button
                  onClick={handleEdit}
                  className="bg-white text-purple-600 px-4 py-2 rounded-lg hover:bg-purple-50 transition-colors"
                >
                  Edit Profile
                </button>
              ) : (
                <div className="space-x-2">
                  <button
                    onClick={handleSave}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                  >
                    Save Changes
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Company Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
              {isEditing ? (
                <input 
                  type="text" 
                  value={companyData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              ) : (
                <p className="w-full p-3 bg-gray-50 rounded-lg">{companyData.name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Industry</label>
              {isEditing ? (
                <input 
                  type="text" 
                  value={companyData.industry}
                  onChange={(e) => handleInputChange('industry', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              ) : (
                <p className="w-full p-3 bg-gray-50 rounded-lg">{companyData.industry}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              {isEditing ? (
                <input 
                  type="text" 
                  value={companyData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              ) : (
                <p className="w-full p-3 bg-gray-50 rounded-lg">{companyData.location}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Company Size</label>
              {isEditing ? (
                <select 
                  value={companyData.size}
                  onChange={(e) => handleInputChange('size', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                >
                  <option value="1-50 employees">1-50 employees</option>
                  <option value="50-100 employees">50-100 employees</option>
                  <option value="100-500 employees">100-500 employees</option>
                  <option value="500+ employees">500+ employees</option>
                </select>
              ) : (
                <p className="w-full p-3 bg-gray-50 rounded-lg">{companyData.size}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
              {isEditing ? (
                <input 
                  type="url" 
                  value={companyData.website}
                  onChange={(e) => handleInputChange('website', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              ) : (
                <p className="w-full p-3 bg-gray-50 rounded-lg">{companyData.website}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              {isEditing ? (
                <input 
                  type="email" 
                  value={companyData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              ) : (
                <p className="w-full p-3 bg-gray-50 rounded-lg">{companyData.email}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
              {isEditing ? (
                <input 
                  type="tel" 
                  value={companyData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              ) : (
                <p className="w-full p-3 bg-gray-50 rounded-lg">{companyData.phone}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Company Description</label>
              {isEditing ? (
                <textarea 
                  rows="4" 
                  value={companyData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              ) : (
                <p className="w-full p-3 bg-gray-50 rounded-lg">{companyData.description}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruiterProfile;