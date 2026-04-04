import React, { useState, useEffect } from 'react';
import { trainingAPI } from '../../services/api';
import { FiCalendar, FiUsers, FiClock, FiUser } from 'react-icons/fi';

const StudentTraining = () => {
  const [trainings, setTrainings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrolledTrainings, setEnrolledTrainings] = useState([]);

  useEffect(() => {
    const fetchTrainings = async () => {
      try {
        const data = await trainingAPI.getAll();
        setTrainings(data);
      } catch (error) {
        console.error('Error fetching trainings:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTrainings();
  }, []);

  const handleEnroll = async (trainingId) => {
    try {
      await trainingAPI.register(1, trainingId); // Mock student ID
      setEnrolledTrainings([...enrolledTrainings, trainingId]);
      alert('Successfully enrolled in training!');
    } catch (error) {
      alert('Error enrolling in training');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-800';
      case 'UPCOMING': return 'bg-blue-100 text-blue-800';
      case 'ONGOING': return 'bg-yellow-100 text-yellow-800';
      case 'COMPLETED': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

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
        <div className="relative bg-gradient-to-r from-purple-600 to-purple-800 rounded-3xl p-8 mb-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 transform translate-x-32 -translate-y-32"></div>
          <div className="relative">
            <h1 className="text-4xl font-bold mb-4">Training <span className="text-yellow-300">Programs</span></h1>
            <p className="text-xl text-purple-100">Enhance your skills with industry-relevant training programs</p>
          </div>
        </div>

        {/* My Enrollments */}
        {enrolledTrainings.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">My Enrollments</h2>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-800">
                You are enrolled in {enrolledTrainings.length} training program(s).
              </p>
            </div>
          </div>
        )}

        {/* Training Programs Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {trainings.map((training) => (
            <div key={training.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-3">
                    <span className="text-2xl">🎓</span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium bg-white bg-opacity-20 backdrop-blur-sm text-white border border-white border-opacity-30`}>
                    {training.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{training.title}</h3>
                <p className="text-purple-100 text-sm">{training.description}</p>
              </div>
              
              <div className="p-6">

              <div className="space-y-4 mb-6">
                <div className="flex items-center text-gray-600">
                  <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                    <FiUser className="text-white text-sm" />
                  </div>
                  <span className="font-medium">Instructor: {training.instructor}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <div className="bg-gradient-to-br from-amber-500 to-amber-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                    <FiClock className="text-white text-sm" />
                  </div>
                  <span className="font-medium">Duration: {training.duration}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                    <FiCalendar className="text-white text-sm" />
                  </div>
                  <span className="font-medium">
                    {new Date(training.start_date).toLocaleDateString()} - {new Date(training.end_date).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center text-gray-600">
                  <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                    <FiUsers className="text-white text-sm" />
                  </div>
                  <span className="font-medium">
                    {training.enrolled_count}/{training.max_participants} enrolled
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Enrollment Progress</span>
                  <span>{Math.round((training.enrolled_count / training.max_participants) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-purple-600 h-2 rounded-full" 
                    style={{ width: `${(training.enrolled_count / training.max_participants) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Action Button */}
              {enrolledTrainings.includes(training.id) ? (
                <button
                  disabled
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-6 rounded-xl font-medium cursor-not-allowed opacity-75"
                >
                  ✓ Enrolled
                </button>
              ) : training.enrolled_count >= training.max_participants ? (
                <button
                  disabled
                  className="w-full bg-gray-100 text-gray-500 py-3 px-6 rounded-xl font-medium cursor-not-allowed"
                >
                  Full
                </button>
              ) : training.status === 'UPCOMING' || training.status === 'ACTIVE' ? (
                <button
                  onClick={() => handleEnroll(training.id)}
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 px-6 rounded-xl font-medium hover:from-purple-700 hover:to-purple-800 transition-all transform hover:scale-105 shadow-lg"
                >
                  Enroll Now
                </button>
              ) : (
                <button
                  disabled
                  className="w-full bg-gray-100 text-gray-500 py-3 px-6 rounded-xl font-medium cursor-not-allowed"
                >
                  {training.status}
                </button>
              )}
              </div>
            </div>
          ))}
        </div>

        {trainings.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 max-w-md mx-auto">
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                alt="No training programs" 
                className="w-32 h-32 rounded-full mx-auto mb-6 opacity-50"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Training Programs Available</h3>
              <p className="text-gray-600">Check back later for new training opportunities and skill development programs.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentTraining;