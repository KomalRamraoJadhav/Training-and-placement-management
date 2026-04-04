import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { applicationsAPI } from '../../services/api';
import { FiEye, FiTrash2, FiCalendar, FiMapPin } from 'react-icons/fi';

const StudentApplications = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        // Check localStorage for real-time updates
        const storedApps = localStorage.getItem('applications');
        if (storedApps) {
          setApplications(JSON.parse(storedApps));
        } else {
          // Mock data if no localStorage
          const mockApps = [
            {
              id: 1,
              job: { 
                title: 'Software Engineer', 
                company: { name: 'Tech Corp' },
                location: 'Mumbai',
                description: 'Join our team as a software engineer working on cutting-edge projects...' 
              },
              status: 'REGISTERED',
              applied_at: '2024-01-15'
            },
            {
              id: 2,
              job: { 
                title: 'Product Manager', 
                company: { name: 'Innovation Ltd' },
                location: 'Pune',
                description: 'Lead product development initiatives and drive business growth...' 
              },
              status: 'SHORTLISTED',
              applied_at: '2024-01-14'
            }
          ];
          setApplications(mockApps);
          localStorage.setItem('applications', JSON.stringify(mockApps));
        }
      } catch (error) {
        console.error('Error fetching applications:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
    
    // Listen for real-time updates
    const handleStorageChange = () => {
      const storedApps = localStorage.getItem('applications');
      if (storedApps) {
        setApplications(JSON.parse(storedApps));
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    // Poll for changes every 2 seconds
    const interval = setInterval(() => {
      const storedApps = localStorage.getItem('applications');
      if (storedApps) {
        const parsedApps = JSON.parse(storedApps);
        setApplications(prev => {
          if (JSON.stringify(prev) !== JSON.stringify(parsedApps)) {
            return parsedApps;
          }
          return prev;
        });
      }
    }, 2000);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [user]);

  const handleWithdraw = async (applicationId) => {
    if (window.confirm('Are you sure you want to withdraw this application?')) {
      try {
        await applicationsAPI.delete(applicationId);
        setApplications(applications.filter(app => app.id !== applicationId));
        alert('Application withdrawn successfully');
      } catch (error) {
        alert('Error withdrawing application');
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'SELECTED': return 'bg-green-100 text-green-800';
      case 'SHORTLISTED': return 'bg-blue-100 text-blue-800';
      case 'INTERVIEWING': return 'bg-yellow-100 text-yellow-800';
      case 'REJECTED': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredApplications = applications.filter(app => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-8 mb-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 transform translate-x-32 -translate-y-32"></div>
          <div className="relative">
            <h1 className="text-4xl font-bold mb-4">My <span className="text-yellow-300">Applications</span></h1>
            <p className="text-xl text-purple-100">Track your job application status and progress</p>
          </div>
        </div>

        {/* Enhanced Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="text-3xl font-bold text-purple-600 mb-2">{applications.length}</div>
            <div className="text-gray-600 font-medium">Total Applications</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full" style={{width: '100%'}}></div>
            </div>
          </div>
          <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {applications.filter(a => a.status === 'SHORTLISTED').length}
            </div>
            <div className="text-gray-600 font-medium">Shortlisted</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full" style={{width: `${applications.length ? (applications.filter(a => a.status === 'SHORTLISTED').length / applications.length) * 100 : 0}%`}}></div>
            </div>
          </div>
          <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="text-3xl font-bold text-yellow-600 mb-2">
              {applications.filter(a => a.status === 'INTERVIEWING').length}
            </div>
            <div className="text-gray-600 font-medium">Interviewing</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-2 rounded-full" style={{width: `${applications.length ? (applications.filter(a => a.status === 'INTERVIEWING').length / applications.length) * 100 : 0}%`}}></div>
            </div>
          </div>
          <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {applications.filter(a => a.status === 'SELECTED').length}
            </div>
            <div className="text-gray-600 font-medium">Selected</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full" style={{width: `${applications.length ? (applications.filter(a => a.status === 'SELECTED').length / applications.length) * 100 : 0}%`}}></div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
          >
            <option value="all">All Applications</option>
            <option value="REGISTERED">Registered</option>
            <option value="SHORTLISTED">Shortlisted</option>
            <option value="INTERVIEWING">Interviewing</option>
            <option value="SELECTED">Selected</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>

        {/* Applications List */}
        <div className="space-y-6">
          {filteredApplications.length > 0 ? (
            filteredApplications.map((application) => (
              <div key={application.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center">
                        <span className="text-white text-xl font-bold">
                          {application.job?.company?.name?.charAt(0) || 'C'}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">
                          {application.job?.title}
                        </h3>
                        <p className="text-purple-600 font-semibold text-lg">
                          {application.job?.company?.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(application.status)}`}>
                        {application.status}
                      </span>
                      {application.status === 'REGISTERED' && (
                        <button
                          onClick={() => handleWithdraw(application.id)}
                          className="p-3 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-6 text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-2">
                      <FiMapPin className="text-purple-500" />
                      <span>{application.job?.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FiCalendar className="text-purple-500" />
                      <span>Applied: {new Date(application.applied_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 leading-relaxed">
                    {application.job?.description?.substring(0, 200)}...
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                alt="No applications" 
                className="w-32 h-32 rounded-full mx-auto mb-6 opacity-50"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Applications Found</h3>
              <p className="text-gray-600 mb-6">You haven't applied to any jobs yet. Start your career journey today!</p>
              <a href="/student/jobs" className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-medium hover:from-purple-700 hover:to-indigo-700 transition-all transform hover:scale-105 shadow-lg">
                Browse Jobs
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentApplications;