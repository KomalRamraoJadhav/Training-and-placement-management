import React, { useState } from 'react';

const AdminStudents = () => {
  const [students, setStudents] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', department: 'CSE', cgpa: 8.5, status: 'ACTIVE' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', department: 'IT', cgpa: 9.1, status: 'PLACED' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', department: 'ECE', cgpa: 7.8, status: 'ACTIVE' }
  ]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg p-8 mb-8 text-white">
          <h1 className="text-4xl font-bold mb-4">Student Management</h1>
          <p className="text-xl">Manage all student records and profiles</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-600">{students.length}</h3>
            <p className="text-gray-600">Total Students</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-500">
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
                  <p className="text-purple-600">{student.department} • CGPA: {student.cgpa}</p>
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
                  onClick={() => alert(`Profile Details:\n\nName: ${student.name}\nEmail: ${student.email}\nDepartment: ${student.department}\nCGPA: ${student.cgpa}\nStatus: ${student.status}`)}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  View Profile
                </button>
                <button 
                  onClick={() => {
                    const newName = prompt('Edit student name:', student.name);
                    if(newName && newName !== student.name) {
                      setStudents(students.map(s => s.id === student.id ? {...s, name: newName} : s));
                      alert('Student updated successfully!');
                    }
                  }}
                  className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700"
                >
                  Edit
                </button>
                {student.status === 'ACTIVE' && (
                  <button 
                    onClick={() => {
                      setStudents(students.map(s => s.id === student.id ? {...s, status: 'PLACED'} : s));
                      alert(`${student.name} marked as placed!`);
                    }}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Mark Placed
                  </button>
                )}
                <button 
                  onClick={() => {
                    if(window.confirm(`Delete ${student.name}?`)) {
                      setStudents(students.filter(s => s.id !== student.id));
                      alert(`${student.name} deleted successfully!`);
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