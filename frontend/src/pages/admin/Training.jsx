import React, { useState } from 'react';

const AdminTraining = () => {
  const [trainings, setTrainings] = useState([
    { id: 1, title: 'Full Stack Development', instructor: 'Dr. Sarah Johnson', duration: '12 weeks', enrolled: 45, status: 'ACTIVE' },
    { id: 2, title: 'Data Science', instructor: 'Prof. Michael Chen', duration: '16 weeks', enrolled: 32, status: 'ACTIVE' },
    { id: 3, title: 'Mobile App Development', instructor: 'Ms. Lisa Wang', duration: '10 weeks', enrolled: 28, status: 'UPCOMING' }
  ]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg p-8 mb-8 text-white">
          <h1 className="text-4xl font-bold mb-4">Training Management</h1>
          <p className="text-xl">Manage all training programs and courses</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-600">{trainings.length}</h3>
            <p className="text-gray-600">Total Programs</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-500">
              {trainings.filter(t => t.status === 'ACTIVE').length}
            </h3>
            <p className="text-gray-600">Active Programs</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-400">
              {trainings.reduce((sum, t) => sum + t.enrolled, 0)}
            </h3>
            <p className="text-gray-600">Total Enrolled</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-600">92%</h3>
            <p className="text-gray-600">Completion Rate</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">Training Programs</h2>
          </div>
          {trainings.map((training) => (
            <div key={training.id} className="p-6 border-b hover:bg-gray-50">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold">{training.title}</h3>
                  <p className="text-purple-600">Instructor: {training.instructor}</p>
                  <p className="text-gray-600">Duration: {training.duration} • Enrolled: {training.enrolled}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  training.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {training.status}
                </span>
              </div>
              <div className="mt-4 flex gap-2">
                <button 
                  onClick={() => alert(`Training Details:\n\nTitle: ${training.title}\nInstructor: ${training.instructor}\nDuration: ${training.duration}\nEnrolled: ${training.enrolled}\nStatus: ${training.status}`)}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  View Details
                </button>
                <button 
                  onClick={() => {
                    const newTitle = prompt('Edit training title:', training.title);
                    if(newTitle && newTitle !== training.title) {
                      setTrainings(trainings.map(t => t.id === training.id ? {...t, title: newTitle} : t));
                      alert('Training updated successfully!');
                    }
                  }}
                  className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700"
                >
                  Edit
                </button>
                <button 
                  onClick={() => alert(`Students in ${training.title}:\n\n• John Doe (CSE)\n• Jane Smith (IT)\n• Mike Johnson (ECE)\n\nTotal: ${training.enrolled} students`)}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Manage Students
                </button>
                {training.status === 'UPCOMING' && (
                  <button 
                    onClick={() => {
                      setTrainings(trainings.map(t => t.id === training.id ? {...t, status: 'ACTIVE'} : t));
                      alert(`${training.title} started successfully!`);
                    }}
                    className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
                  >
                    Start Training
                  </button>
                )}
                <button 
                  onClick={() => {
                    if(window.confirm(`Delete ${training.title}?`)) {
                      setTrainings(trainings.filter(t => t.id !== training.id));
                      alert(`${training.title} deleted successfully!`);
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

export default AdminTraining;