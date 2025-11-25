import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit, FiTrash2, FiEye, FiMapPin, FiDollarSign, FiCalendar, FiUsers, FiCheck, FiX } from 'react-icons/fi';

const RecruiterJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    salary: '',
    deadline: '',
    skills_required: '',
    max_applications: ''
  });

  useEffect(() => {
    // Load jobs from localStorage or use mock data
    const storedJobs = localStorage.getItem('recruiterJobs');
    if (storedJobs) {
      setJobs(JSON.parse(storedJobs));
    } else {
      const mockJobs = [
        {
          id: 1,
          title: 'Senior Software Engineer',
          description: 'We are looking for an experienced software engineer...',
          location: 'Mumbai',
          salary: '₹8-12 LPA',
          deadline: '2024-02-15',
          skills_required: ['React', 'Node.js', 'MongoDB'],
          max_applications: 50,
          applications_count: 23,
          status: 'ACTIVE',
          filled_positions: 0
        },
        {
          id: 2,
          title: 'Product Manager',
          description: 'Join our product team to drive innovation...',
          location: 'Pune',
          salary: '₹12-18 LPA',
          deadline: '2024-02-20',
          skills_required: ['Product Management', 'Analytics', 'Strategy'],
          max_applications: 30,
          applications_count: 15,
          status: 'ACTIVE',
          filled_positions: 0
        }
      ];
      setJobs(mockJobs);
      localStorage.setItem('recruiterJobs', JSON.stringify(mockJobs));
    }
    setLoading(false);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newJob = {
      id: editingJob ? editingJob.id : Date.now(),
      ...formData,
      skills_required: formData.skills_required.split(',').map(s => s.trim()),
      applications_count: editingJob ? editingJob.applications_count : 0,
      status: 'ACTIVE',
      filled_positions: editingJob ? editingJob.filled_positions : 0
    };

    let updatedJobs;
    if (editingJob) {
      updatedJobs = jobs.map(job => job.id === editingJob.id ? newJob : job);
    } else {
      updatedJobs = [...jobs, newJob];
    }
    
    setJobs(updatedJobs);
    localStorage.setItem('recruiterJobs', JSON.stringify(updatedJobs));

    setFormData({
      title: '',
      description: '',
      location: '',
      salary: '',
      deadline: '',
      skills_required: '',
      max_applications: ''
    });
    setShowForm(false);
    setEditingJob(null);
    alert(editingJob ? 'Job updated successfully!' : 'Job posted successfully!');
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setFormData({
      ...job,
      skills_required: job.skills_required.join(', ')
    });
    setShowForm(true);
  };

  const handleDelete = (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      const updatedJobs = jobs.filter(job => job.id !== jobId);
      setJobs(updatedJobs);
      localStorage.setItem('recruiterJobs', JSON.stringify(updatedJobs));
      alert('Job deleted successfully!');
    }
  };

  const handleStatusToggle = (jobId) => {
    const updatedJobs = jobs.map(job => 
      job.id === jobId 
        ? { ...job, status: job.status === 'ACTIVE' ? 'CLOSED' : 'ACTIVE' }
        : job
    );
    setJobs(updatedJobs);
    localStorage.setItem('recruiterJobs', JSON.stringify(updatedJobs));
    alert('Job status updated!');
  };

  const handleMarkFilled = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    const positions = prompt(`How many positions were filled? (Max: ${job.max_applications})`);
    if (positions && !isNaN(positions)) {
      const updatedJobs = jobs.map(j => 
        j.id === jobId 
          ? { ...j, filled_positions: parseInt(positions), status: 'FILLED' }
          : j
      );
      setJobs(updatedJobs);
      localStorage.setItem('recruiterJobs', JSON.stringify(updatedJobs));
      alert('Job marked as filled!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-8 mb-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="relative flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-4">Job <span className="text-yellow-300">Management</span></h1>
              <p className="text-xl text-emerald-100">Create and manage your job postings</p>
            </div>
            <button 
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-3 rounded-xl font-bold hover:from-yellow-300 hover:to-orange-400 transition-all transform hover:scale-105 shadow-lg flex items-center space-x-2"
            >
              <FiPlus />
              <span>Post New Job</span>
            </button>
          </div>
        </div>

        {/* Job Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold mb-6">{editingJob ? 'Edit Job' : 'Post New Job'}</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Job Title"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  required
                />
                <textarea
                  placeholder="Job Description"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 h-32"
                  required
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Location"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Salary Range"
                    value={formData.salary}
                    onChange={(e) => setFormData({...formData, salary: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="date"
                    placeholder="Application Deadline"
                    value={formData.deadline}
                    onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                  <input
                    type="number"
                    placeholder="Max Applications"
                    value={formData.max_applications}
                    onChange={(e) => setFormData({...formData, max_applications: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                </div>
                <input
                  type="text"
                  placeholder="Required Skills (comma separated)"
                  value={formData.skills_required}
                  onChange={(e) => setFormData({...formData, skills_required: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  required
                />
                <div className="flex space-x-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-emerald-600 text-white py-3 rounded-lg font-medium hover:bg-emerald-700"
                  >
                    {editingJob ? 'Update Job' : 'Post Job'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingJob(null);
                      setFormData({
                        title: '',
                        description: '',
                        location: '',
                        salary: '',
                        deadline: '',
                        skills_required: '',
                        max_applications: ''
                      });
                    }}
                    className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Jobs Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <div key={job.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-3">
                    <span className="text-2xl">💼</span>
                  </div>
                  <span className="px-3 py-1 rounded-full text-sm font-semibold bg-white bg-opacity-20 backdrop-blur-sm text-white border border-white border-opacity-30">
                    {job.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{job.title}</h3>
                <p className="text-emerald-100 text-sm">{job.description.substring(0, 100)}...</p>
              </div>

              <div className="p-6">
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-gray-600">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                      <FiMapPin className="text-white text-sm" />
                    </div>
                    <span className="font-medium">{job.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <div className="bg-gradient-to-br from-green-500 to-green-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                      <FiDollarSign className="text-white text-sm" />
                    </div>
                    <span className="font-medium">{job.salary}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                      <FiCalendar className="text-white text-sm" />
                    </div>
                    <span className="font-medium">Deadline: {new Date(job.deadline).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                      <FiUsers className="text-white text-sm" />
                    </div>
                    <span className="font-medium">{job.applications_count}/{job.max_applications} applications</span>
                  </div>
                  {job.filled_positions > 0 && (
                    <div className="flex items-center text-gray-600">
                      <div className="bg-gradient-to-br from-green-500 to-green-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                        <FiCheck className="text-white text-sm" />
                      </div>
                      <span className="font-medium">{job.filled_positions} positions filled</span>
                    </div>
                  )}
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {job.skills_required.slice(0, 3).map((skill, index) => (
                      <span key={index} className="px-3 py-1 bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 text-xs font-medium rounded-full border border-emerald-200">
                        {skill}
                      </span>
                    ))}
                    {job.skills_required.length > 3 && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                        +{job.skills_required.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => handleStatusToggle(job.id)}
                      className={`flex-1 ${job.status === 'ACTIVE' ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800' : 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800'} text-white py-2 px-4 rounded-xl font-medium transition-all text-sm flex items-center justify-center space-x-1`}
                    >
                      {job.status === 'ACTIVE' ? <FiX className="w-4 h-4" /> : <FiCheck className="w-4 h-4" />}
                      <span>{job.status === 'ACTIVE' ? 'Close Job' : 'Reopen Job'}</span>
                    </button>
                    <button 
                      onClick={() => handleEdit(job)}
                      className="bg-gradient-to-r from-yellow-600 to-yellow-700 text-white py-2 px-4 rounded-xl font-medium hover:from-yellow-700 hover:to-yellow-800 transition-all text-sm"
                    >
                      <FiEdit className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex space-x-2">
                    {job.status === 'ACTIVE' && (
                      <button 
                        onClick={() => handleMarkFilled(job.id)}
                        className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white py-2 px-4 rounded-xl font-medium hover:from-purple-700 hover:to-purple-800 transition-all text-sm flex items-center justify-center space-x-1"
                      >
                        <FiCheck className="w-4 h-4" />
                        <span>Mark Filled</span>
                      </button>
                    )}
                    <button 
                      onClick={() => handleDelete(job.id)}
                      className="bg-gradient-to-r from-red-600 to-red-700 text-white py-2 px-4 rounded-xl font-medium hover:from-red-700 hover:to-red-800 transition-all text-sm"
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {jobs.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 max-w-md mx-auto">
              <img 
                src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                alt="No jobs" 
                className="w-32 h-32 rounded-full mx-auto mb-6 opacity-50"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Jobs Posted Yet</h3>
              <p className="text-gray-600 mb-6">Start recruiting top talent by posting your first job!</p>
              <button 
                onClick={() => setShowForm(true)}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-xl font-medium hover:from-emerald-700 hover:to-teal-700 transition-all"
              >
                Post Your First Job
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecruiterJobs;