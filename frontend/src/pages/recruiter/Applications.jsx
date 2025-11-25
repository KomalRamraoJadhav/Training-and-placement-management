import React, { useState } from 'react';
import { FiUsers, FiCheckCircle, FiX, FiCalendar, FiMail, FiPhone, FiEye } from 'react-icons/fi';

const RecruiterApplications = () => {
  const [applications, setApplications] = useState([
    {
      id: 1,
      student: { name: 'John Doe', email: 'john@example.com', phone: '+91 9876543210' },
      job: { title: 'Software Engineer', location: 'Mumbai' },
      status: 'REGISTERED',
      applied_at: '2024-01-15'
    },
    {
      id: 2,
      student: { name: 'Jane Smith', email: 'jane@example.com', phone: '+91 9876543211' },
      job: { title: 'Product Manager', location: 'Pune' },
      status: 'SHORTLISTED',
      applied_at: '2024-01-14'
    }
  ]);

  const handleStatusUpdate = (applicationId, newStatus) => {
    setApplications(applications.map(app => 
      app.id === applicationId ? { ...app, status: newStatus } : app
    ));
    
    // Store in localStorage to simulate real-time updates
    const updatedApps = applications.map(app => 
      app.id === applicationId ? { ...app, status: newStatus } : app
    );
    localStorage.setItem('applications', JSON.stringify(updatedApps));
    
    alert(`Application ${newStatus.toLowerCase()} successfully!`);
  };

  const handleViewResume = (studentName) => {
    alert(`Opening resume for ${studentName}`);
    // In real app, this would open resume in new tab
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'SELECTED': return 'bg-green-100 text-green-800 border-green-200';
      case 'SHORTLISTED': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'REJECTED': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-8 mb-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="relative">
            <h1 className="text-4xl font-bold mb-4">Job <span className="text-yellow-300">Applications</span></h1>
            <p className="text-xl text-emerald-100">Review and manage candidate applications</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="text-3xl font-bold text-emerald-600 mb-2">{applications.length}</div>
            <div className="text-gray-600 font-medium">Total Applications</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {applications.filter(a => a.status === 'SHORTLISTED').length}
            </div>
            <div className="text-gray-600 font-medium">Shortlisted</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="text-3xl font-bold text-yellow-600 mb-2">0</div>
            <div className="text-gray-600 font-medium">Interviewing</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="text-3xl font-bold text-green-600 mb-2">0</div>
            <div className="text-gray-600 font-medium">Selected</div>
          </div>
        </div>

        {/* Applications List */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="divide-y divide-gray-200">
            {applications.map((application) => (
              <div key={application.id} className="p-6 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">
                          {application.student.name}
                        </h3>
                        <p className="text-emerald-600 font-medium">
                          Applied for: {application.job.title}
                        </p>
                      </div>
                      <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${getStatusColor(application.status)}`}>
                        {application.status}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center text-gray-600">
                        <FiMail className="mr-2 text-blue-500" />
                        <span className="font-medium">{application.student.email}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <FiPhone className="mr-2 text-green-500" />
                        <span className="font-medium">{application.student.phone}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <FiCalendar className="mr-2 text-purple-500" />
                        <span className="font-medium">Applied: {new Date(application.applied_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-3">
                      <button 
                        onClick={() => handleViewResume(application.student.name)}
                        className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-xl font-medium hover:from-blue-700 hover:to-blue-800 transition-all"
                      >
                        <FiEye />
                        <span>View Resume</span>
                      </button>
                      
                      {application.status === 'REGISTERED' && (
                        <>
                          <button 
                            onClick={() => handleStatusUpdate(application.id, 'SHORTLISTED')}
                            className="flex items-center space-x-2 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white px-4 py-2 rounded-xl font-medium hover:from-emerald-700 hover:to-emerald-800 transition-all"
                          >
                            <FiCheckCircle />
                            <span>Shortlist</span>
                          </button>
                          <button 
                            onClick={() => handleStatusUpdate(application.id, 'REJECTED')}
                            className="flex items-center space-x-2 bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-2 rounded-xl font-medium hover:from-red-700 hover:to-red-800 transition-all"
                          >
                            <FiX />
                            <span>Reject</span>
                          </button>
                        </>
                      )}
                      
                      {application.status === 'SHORTLISTED' && (
                        <button 
                          onClick={() => handleStatusUpdate(application.id, 'SELECTED')}
                          className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-2 rounded-xl font-medium hover:from-green-700 hover:to-green-800 transition-all"
                        >
                          <FiCheckCircle />
                          <span>Select</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruiterApplications;