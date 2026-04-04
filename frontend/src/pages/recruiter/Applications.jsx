import React, { useState } from 'react';

const RecruiterApplications = () => {
  const [applications, setApplications] = useState([
    {id: 1, name: 'John Doe', job: 'Software Engineer', status: 'PENDING', email: 'john@example.com', phone: '+91 9876543210'},
    {id: 2, name: 'Jane Smith', job: 'Product Manager', status: 'SHORTLISTED', email: 'jane@example.com', phone: '+91 9876543211'},
    {id: 3, name: 'Mike Johnson', job: 'Data Analyst', status: 'PENDING', email: 'mike@example.com', phone: '+91 9876543212'}
  ]);

  const handleStatusChange = (id, newStatus) => {
    setApplications(applications.map(app => 
      app.id === id ? {...app, status: newStatus} : app
    ));
    
    const app = applications.find(a => a.id === id);
    alert(`${app.name} has been ${newStatus.toLowerCase()} for ${app.job}`);
    
    // Update localStorage for student dashboard
    const storedApps = JSON.parse(localStorage.getItem('applications') || '[]');
    const updatedApps = storedApps.map(app => 
      app.id === id ? {...app, status: newStatus} : app
    );
    localStorage.setItem('applications', JSON.stringify(updatedApps));
  };

  const handleViewResume = (candidate) => {
    const resumeContent = `
      <html>
        <head><title>Resume - ${candidate.name}</title></head>
        <body style="font-family: Arial, sans-serif; padding: 20px;">
          <h1>${candidate.name}</h1>
          <p><strong>Email:</strong> ${candidate.email}</p>
          <p><strong>Phone:</strong> ${candidate.phone}</p>
          <p><strong>Applied for:</strong> ${candidate.job}</p>
          <hr>
          <h2>Experience</h2>
          <p>• 2+ years in software development</p>
          <p>• Worked on React, Node.js projects</p>
          <h2>Skills</h2>
          <p>React, JavaScript, Python, SQL, Git</p>
          <h2>Education</h2>
          <p>B.Tech Computer Science Engineering</p>
          <p>CGPA: 8.5/10</p>
        </body>
      </html>
    `;
    
    const newWindow = window.open('', '_blank');
    newWindow.document.write(resumeContent);
    newWindow.document.close();
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'SHORTLISTED': return 'bg-blue-100 text-blue-800';
      case 'REJECTED': return 'bg-red-100 text-red-800';
      case 'SELECTED': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const stats = {
    total: applications.length,
    shortlisted: applications.filter(a => a.status === 'SHORTLISTED').length,
    rejected: applications.filter(a => a.status === 'REJECTED').length,
    selected: applications.filter(a => a.status === 'SELECTED').length
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-purple-600 rounded-3xl p-8 mb-8 text-white">
          <h1 className="text-4xl font-bold mb-4">Job Applications</h1>
          <p className="text-xl">Review and manage candidate applications</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">{stats.total}</div>
            <div className="text-gray-600 font-medium">Total Applications</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">{stats.shortlisted}</div>
            <div className="text-gray-600 font-medium">Shortlisted</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-red-600 mb-2">{stats.rejected}</div>
            <div className="text-gray-600 font-medium">Rejected</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">{stats.selected}</div>
            <div className="text-gray-600 font-medium">Selected</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">Applications List</h2>
          </div>
          
          {applications.map((app) => (
            <div key={app.id} className="p-6 border-b hover:bg-gray-50">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold">{app.name}</h3>
                  <p className="text-purple-600 font-medium">Applied for: {app.job}</p>
                  <p className="text-gray-600">{app.email}</p>
                  <p className="text-gray-600">{app.phone}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(app.status)}`}>
                  {app.status}
                </span>
              </div>
              
              <div className="flex gap-2 flex-wrap">
                <button 
                  onClick={() => handleViewResume(app)}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  View Resume
                </button>
                
                {app.status !== 'SHORTLISTED' && (
                  <button 
                    onClick={() => handleStatusChange(app.id, 'SHORTLISTED')}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Shortlist
                  </button>
                )}
                
                {app.status !== 'REJECTED' && (
                  <button 
                    onClick={() => handleStatusChange(app.id, 'REJECTED')}
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                  >
                    Reject
                  </button>
                )}
                
                {app.status === 'SHORTLISTED' && (
                  <button 
                    onClick={() => handleStatusChange(app.id, 'SELECTED')}
                    className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
                  >
                    Select for Final Round
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecruiterApplications;