import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 mb-8 text-white">
          <h1 className="text-4xl font-bold mb-4">Admin Dashboard</h1>
          <p className="text-xl">Manage the entire placement system</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-blue-600">1,247</h3>
            <p className="text-gray-600">Total Students</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-green-600">89</h3>
            <p className="text-gray-600">Companies</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-600">156</h3>
            <p className="text-gray-600">Active Jobs</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-orange-600">78%</h3>
            <p className="text-gray-600">Placement Rate</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/admin/students" className="bg-blue-600 text-white p-4 rounded-lg text-center hover:bg-blue-700">
              Manage Students
            </Link>
            <Link to="/admin/companies" className="bg-green-600 text-white p-4 rounded-lg text-center hover:bg-green-700">
              Manage Companies
            </Link>
            <Link to="/admin/jobs" className="bg-purple-600 text-white p-4 rounded-lg text-center hover:bg-purple-700">
              Manage Jobs
            </Link>
            <Link to="/admin/training" className="bg-orange-600 text-white p-4 rounded-lg text-center hover:bg-orange-700">
              Training Programs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;