import React, { useState } from 'react';

const AdminCompanies = () => {
  const [companies, setCompanies] = useState([
    { id: 1, name: 'Tech Solutions Inc.', industry: 'IT', jobs: 5, hired: 23, status: 'ACTIVE' },
    { id: 2, name: 'Innovation Corp', industry: 'Software', jobs: 3, hired: 15, status: 'ACTIVE' },
    { id: 3, name: 'DataTech Systems', industry: 'Analytics', jobs: 2, hired: 8, status: 'PENDING' }
  ]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg p-8 mb-8 text-white">
          <h1 className="text-4xl font-bold mb-4">Company Management</h1>
          <p className="text-xl">Manage all registered companies and recruiters</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-600">{companies.length}</h3>
            <p className="text-gray-600">Total Companies</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-500">
              {companies.filter(c => c.status === 'ACTIVE').length}
            </h3>
            <p className="text-gray-600">Active Companies</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-600">
              {companies.reduce((sum, c) => sum + c.jobs, 0)}
            </h3>
            <p className="text-gray-600">Total Jobs</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-400">
              {companies.reduce((sum, c) => sum + c.hired, 0)}
            </h3>
            <p className="text-gray-600">Students Hired</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">Companies List</h2>
          </div>
          {companies.map((company) => (
            <div key={company.id} className="p-6 border-b hover:bg-gray-50">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold">{company.name}</h3>
                  <p className="text-purple-600">{company.industry}</p>
                  <p className="text-gray-600">Jobs Posted: {company.jobs} • Students Hired: {company.hired}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  company.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {company.status}
                </span>
              </div>
              <div className="mt-4 flex gap-2">
                <button 
                  onClick={() => alert(`Company Details:\n\nName: ${company.name}\nIndustry: ${company.industry}\nJobs Posted: ${company.jobs}\nStudents Hired: ${company.hired}\nStatus: ${company.status}`)}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  View Details
                </button>
                <button 
                  onClick={() => {
                    const newName = prompt('Edit company name:', company.name);
                    if(newName && newName !== company.name) {
                      setCompanies(companies.map(c => c.id === company.id ? {...c, name: newName} : c));
                      alert('Company updated successfully!');
                    }
                  }}
                  className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700"
                >
                  Edit
                </button>
                <button 
                  onClick={() => alert(`Jobs by ${company.name}:\n\n• Software Engineer\n• Product Manager\n• Data Analyst\n\nTotal: ${company.jobs} jobs`)}
                  className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
                >
                  View Jobs
                </button>
                {company.status === 'PENDING' && (
                  <button 
                    onClick={() => {
                      setCompanies(companies.map(c => c.id === company.id ? {...c, status: 'ACTIVE'} : c));
                      alert(`${company.name} approved successfully!`);
                    }}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Approve
                  </button>
                )}
                <button 
                  onClick={() => {
                    if(window.confirm(`Delete ${company.name}?`)) {
                      setCompanies(companies.filter(c => c.id !== company.id));
                      alert(`${company.name} deleted successfully!`);
                    }
                  }}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminCompanies;