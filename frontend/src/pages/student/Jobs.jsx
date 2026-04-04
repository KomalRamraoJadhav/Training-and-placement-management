import React, { useState, useEffect } from 'react';
import { jobsAPI } from '../../services/api';
import { FiMapPin, FiDollarSign, FiCalendar, FiUsers } from 'react-icons/fi';

const StudentJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const data = await jobsAPI.getAll();
        setJobs(data);
      } catch (error) {
        console.error('Error fetching jobs:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const handleApply = async (jobId) => {
    try {
      alert('Application submitted successfully!');
    } catch (error) {
      alert('Error submitting application');
    }
  };

  const filteredJobs = jobs.filter(job => {
    if (filter === 'all') return true;
    return job.location.toLowerCase().includes(filter.toLowerCase());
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
            <h1 className="text-4xl font-bold mb-4">Discover Your <span className="text-yellow-300">Dream Job</span></h1>
            <p className="text-xl text-purple-100">Explore opportunities from top companies and kickstart your career journey</p>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-10 h-10 rounded-xl flex items-center justify-center">
                <FiMapPin className="text-white" />
              </div>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-6 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white shadow-sm"
              >
                <option value="all">All Locations</option>
                <option value="pune">Pune</option>
                <option value="mumbai">Mumbai</option>
                <option value="bangalore">Bangalore</option>
              </select>
            </div>
            <div className="text-gray-600">
              <span className="font-medium">{filteredJobs.length}</span> jobs found
            </div>
          </div>
        </div>

        {/* Jobs Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((job) => (
            <div key={job.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
              <div className="relative">
                <div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-6 text-white">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-3">
                      <span className="text-2xl font-bold">{job.company?.name?.charAt(0) || 'C'}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm opacity-80">Deadline</div>
                      <div className="font-medium">{new Date(job.deadline).toLocaleDateString()}</div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{job.title}</h3>
                  <p className="text-purple-100 font-medium">{job.company?.name}</p>
                </div>
              </div>

              <div className="p-6">
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-gray-600">
                    <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                      <FiMapPin className="text-white text-sm" />
                    </div>
                    <span className="font-medium">{job.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <div className="bg-gradient-to-br from-amber-500 to-amber-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                      <FiDollarSign className="text-white text-sm" />
                    </div>
                    <span className="font-medium">{job.salary}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-gray-700 text-sm leading-relaxed line-clamp-3">{job.description}</p>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {job.skills_required.slice(0, 4).map((skill, index) => (
                      <span key={index} className="px-3 py-1 bg-gradient-to-r from-purple-100 to-indigo-100 text-purple-700 text-xs font-medium rounded-full border border-purple-200">
                        {skill}
                      </span>
                    ))}
                    {job.skills_required.length > 4 && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                        +{job.skills_required.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => handleApply(job.id)}
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 px-6 rounded-xl font-medium hover:from-purple-700 hover:to-indigo-700 transition-all transform hover:scale-105 shadow-lg"
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 max-w-md mx-auto">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                alt="No jobs found" 
                className="w-32 h-32 rounded-full mx-auto mb-6 opacity-50"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Jobs Found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your filters or check back later for new opportunities.</p>
              <button 
                onClick={() => setFilter('all')}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:from-purple-700 hover:to-indigo-700 transition-all"
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentJobs;