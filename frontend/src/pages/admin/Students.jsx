import React, { useState } from 'react';

const AdminStudents = () => {
  const [students] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', department: 'CSE', cgpa: 8.5, status: 'ACTIVE' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', department: 'IT', cgpa: 9.1, status: 'PLACED' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', department: 'ECE', cgpa: 7.8, status: 'ACTIVE' }
  ]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-8 mb-8 text-white">
          <h1 className="text-4xl font-bold mb-4">Student Management</h1>
          <p className="text-xl">Manage all student records and profiles</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-blue-600">{students.length}</h3>
            <p className="text-gray-600">Total Students</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-green-600">
              {students.filter(s => s.status === 'PLACED').length}
            </h3>
            <p className="text-gray-600">Placed Students</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-600">8.8</h3>
            <p className="text-gray-600">Average CGPA</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">Students List</h2>
          </div>
          {students.map((student) => (
            <div key={student.id} className="p-6 border-b hover:bg-gray-50">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold">{student.name}</h3>
                  <p className="text-blue-600">{student.department} • CGPA: {student.cgpa}</p>
                  <p className="text-gray-600">{student.email}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  student.status === 'PLACED' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                }`}>
                  {student.status}
                </span>
              </div>
              <div className="mt-4 flex gap-2">
                <button 
                  onClick={() => alert(`Viewing profile for ${student.name}`)}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  View Profile
                </button>
                <button 
                  onClick={() => alert(`Editing ${student.name}`)}
                  className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700"
                >
                  Edit
                </button>
                <button 
                  onClick={() => {
                    if(window.confirm(`Delete ${student.name}?`)) {
                      alert(`${student.name} deleted successfully`);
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

export default AdminStudents;