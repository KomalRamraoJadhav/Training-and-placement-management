import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative bg-gradient-to-r from-purple-600 to-purple-800 rounded-3xl p-8 mb-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 transform translate-x-32 -translate-y-32"></div>
          <div className="relative">
            <h1 className="text-4xl font-bold mb-2">Welcome back, <span className="text-yellow-300">Admin!</span></h1>
            <p className="text-xl text-purple-100 mb-6">Ready to manage the placement system efficiently?</p>
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold">System Health: 98%</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">Active Users: 1,247</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-3xl font-bold text-purple-600 mb-2">1,247</div>
            <div className="text-gray-600 font-medium">Total Students</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-3xl font-bold text-purple-500 mb-2">89</div>
            <div className="text-gray-600 font-medium">Companies</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-3xl font-bold text-purple-400 mb-2">156</div>
            <div className="text-gray-600 font-medium">Active Jobs</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-3xl font-bold text-purple-300 mb-2">98%</div>
            <div className="text-gray-600 font-medium">System Health</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Activities</h2>
              <span className="text-purple-600 hover:text-purple-800 font-medium cursor-pointer">View All</span>
            </div>
            <div className="space-y-4">
              {[{action:'New student registration',user:'John Doe',time:'2 hours ago',type:'student'},{action:'Company profile updated',user:'Tech Corp',time:'4 hours ago',type:'company'},{action:'Job posting approved',user:'Innovation Ltd',time:'6 hours ago',type:'job'}].map((activity,i)=>(
                <div key={i} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${activity.type==='student'?'bg-blue-600':activity.type==='company'?'bg-green-600':'bg-purple-600'}`}>
                    {activity.user.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{activity.action}</h3>
                    <p className="text-sm text-gray-600">{activity.user} • {activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
            <div className="space-y-4">
              <Link to="/admin/students" className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors group">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-700 transition-colors">
                  <span className="text-white text-xl">🎓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Manage Students</h3>
                  <p className="text-sm text-gray-600">View and manage student records</p>
                </div>
              </Link>
              <Link to="/admin/companies" className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors group">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center group-hover:bg-green-700 transition-colors">
                  <span className="text-white text-xl">🏢</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Manage Companies</h3>
                  <p className="text-sm text-gray-600">Oversee company registrations</p>
                </div>
              </Link>
              <Link to="/admin/jobs" className="flex items-center space-x-4 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors group">
                <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center group-hover:bg-purple-700 transition-colors">
                  <span className="text-white text-xl">💼</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Manage Jobs</h3>
                  <p className="text-sm text-gray-600">Approve and monitor job postings</p>
                </div>
              </Link>
              <Link to="/admin/inquiries" className="flex items-center space-x-4 p-4 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors group">
                <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center group-hover:bg-indigo-700 transition-colors">
                  <span className="text-white text-xl">📧</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Contact Inquiries</h3>
                  <p className="text-sm text-gray-600">Manage contact form submissions</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;