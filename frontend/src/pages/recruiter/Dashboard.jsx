import React from 'react';
import { Link } from 'react-router-dom';
import { FiBriefcase, FiUsers, FiTrendingUp, FiPlus } from 'react-icons/fi';

const RecruiterDashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-8 mb-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="relative">
            <h1 className="text-4xl font-bold mb-4">Recruiter <span className="text-yellow-300">Dashboard</span></h1>
            <p className="text-xl text-emerald-100">Welcome back! Manage your recruitment process</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 w-12 h-12 rounded-xl flex items-center justify-center">
                <FiBriefcase className="text-white text-xl" />
              </div>
            </div>
            <div className="text-3xl font-bold text-emerald-600 mb-2">12</div>
            <div className="text-gray-600 font-medium">Active Jobs</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-12 h-12 rounded-xl flex items-center justify-center">
                <FiUsers className="text-white text-xl" />
              </div>
            </div>
            <div className="text-3xl font-bold text-blue-600 mb-2">156</div>
            <div className="text-gray-600 font-medium">Applications</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-12 h-12 rounded-xl flex items-center justify-center">
                <FiTrendingUp className="text-white text-xl" />
              </div>
            </div>
            <div className="text-3xl font-bold text-purple-600 mb-2">34</div>
            <div className="text-gray-600 font-medium">Shortlisted</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-12 h-12 rounded-xl flex items-center justify-center">
                <FiUsers className="text-white text-xl" />
              </div>
            </div>
            <div className="text-3xl font-bold text-orange-600 mb-2">8</div>
            <div className="text-gray-600 font-medium">Hired</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/recruiter/jobs" className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-xl font-medium hover:from-emerald-700 hover:to-teal-700 transition-all flex items-center space-x-3">
              <FiPlus />
              <span>Post New Job</span>
            </Link>
            <Link to="/recruiter/applications" className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-xl font-medium hover:from-blue-700 hover:to-blue-800 transition-all flex items-center space-x-3">
              <FiUsers />
              <span>Review Applications</span>
            </Link>
            <Link to="/recruiter/jobs" className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-6 rounded-xl font-medium hover:from-purple-700 hover:to-purple-800 transition-all flex items-center space-x-3">
              <FiTrendingUp />
              <span>Manage Jobs</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruiterDashboard;