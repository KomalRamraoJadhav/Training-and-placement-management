import React, { useState } from 'react';

const AdminJobs = () => {
  const [jobs] = useState([
    { id: 1, title: 'Software Engineer', company: 'Tech Solutions', salary: '₹8-12 LPA', applications: 23, status: 'ACTIVE' },
    { id: 2, title: 'Product Manager', company: 'Innovation Corp', salary: '₹12-18 LPA', applications: 15, status: 'ACTIVE' },
    { id: 3, title: 'Data Analyst', company: 'DataTech Systems', salary: '₹6-10 LPA', applications: 8, status: 'CLOSED' }
  ]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg p-8 mb-8 text-white">
          <h1 className="text-4xl font-bold mb-4">Job Management</h1>
          <p className="text-xl">Monitor and manage all job postings across the platform</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-600">{jobs.length}</h3>
            <p className="text-gray-600">Total Jobs</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-green-600">
              {jobs.filter(j => j.status === 'ACTIVE').length}
            </h3>
            <p className="text-gray-600">Active Jobs</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-blue-600">
              {jobs.reduce((sum, j) => sum + j.applications, 0)}
            </h3>
            <p className="text-gray-600">Total Applications</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-orange-600">85%</h3>
            <p className="text-gray-600">Success Rate</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">Jobs List</h2>
          </div>
          {jobs.map((job) => (
            <div key={job.id} className="p-6 border-b hover:bg-gray-50">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold">{job.title}</h3>
                  <p className="text-purple-600">{job.company}</p>
                  <p className="text-gray-600">{job.salary} • {job.applications} applications</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  job.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {job.status}
                </span>
              </div>
              <div className="mt-4 flex gap-2">
                <button 
                  onClick={() => alert(`Viewing details for ${job.title}`)}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  View Details
                </button>
                <button 
                  onClick={() => alert(`Editing ${job.title}`)}
                  className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700"
                >
                  Edit
                </button>
                <button 
                  onClick={() => alert(`${job.title} approved successfully`)}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Approve
                </button>
                <button 
                  onClick={() => {
                    if(window.confirm(`Close ${job.title}?`)) {
                      alert(`${job.title} closed successfully`);
                    }
                  }}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  Close
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminJobs;