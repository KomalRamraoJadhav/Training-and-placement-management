import React, { useState } from 'react';

const RecruiterJobs = () => {
  const [jobs, setJobs] = useState([
    {id: 1, title: 'Software Engineer', dept: 'IT', applications: 45, salary: '8-12 LPA', location: 'Mumbai'},
    {id: 2, title: 'Product Manager', dept: 'Product', applications: 23, salary: '15-20 LPA', location: 'Pune'},
    {id: 3, title: 'Data Analyst', dept: 'Analytics', applications: 18, salary: '6-10 LPA', location: 'Bangalore'}
  ]);
  
  const [editingJob, setEditingJob] = useState(null);
  const [newJob, setNewJob] = useState({title: '', dept: '', location: '', salary: '', description: ''});

  const handleEdit = (job) => {
    setEditingJob({...job});
  };

  const handleSaveEdit = () => {
    setJobs(jobs.map(job => job.id === editingJob.id ? editingJob : job));
    setEditingJob(null);
    alert('Job updated successfully!');
  };

  const handleDelete = (id) => {
    if(confirm('Are you sure you want to delete this job?')) {
      setJobs(jobs.filter(job => job.id !== id));
      alert('Job deleted successfully!');
    }
  };

  const handlePostJob = () => {
    if(newJob.title && newJob.dept) {
      const job = {...newJob, id: Date.now(), applications: 0};
      setJobs([...jobs, job]);
      setNewJob({title: '', dept: '', location: '', salary: '', description: ''});
      alert('Job posted successfully!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-purple-600 rounded-3xl p-8 mb-8 text-white">
          <h1 className="text-4xl font-bold mb-4">Manage Jobs</h1>
          <p className="text-xl">Post and manage your job openings</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Post New Job</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input 
              type="text" 
              placeholder="Job Title" 
              value={newJob.title}
              onChange={(e) => setNewJob({...newJob, title: e.target.value})}
              className="p-3 border rounded-lg"
            />
            <input 
              type="text" 
              placeholder="Department" 
              value={newJob.dept}
              onChange={(e) => setNewJob({...newJob, dept: e.target.value})}
              className="p-3 border rounded-lg"
            />
            <input 
              type="text" 
              placeholder="Location" 
              value={newJob.location}
              onChange={(e) => setNewJob({...newJob, location: e.target.value})}
              className="p-3 border rounded-lg"
            />
            <input 
              type="text" 
              placeholder="Salary Range" 
              value={newJob.salary}
              onChange={(e) => setNewJob({...newJob, salary: e.target.value})}
              className="p-3 border rounded-lg"
            />
            <textarea 
              placeholder="Job Description" 
              rows="4" 
              value={newJob.description}
              onChange={(e) => setNewJob({...newJob, description: e.target.value})}
              className="md:col-span-2 p-3 border rounded-lg"
            ></textarea>
          </div>
          <button onClick={handlePostJob} className="mt-4 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700">
            Post Job
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Active Jobs ({jobs.length})</h2>
          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job.id} className="p-4 border rounded-lg">
                {editingJob && editingJob.id === job.id ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input 
                        type="text" 
                        value={editingJob.title}
                        onChange={(e) => setEditingJob({...editingJob, title: e.target.value})}
                        className="p-2 border rounded"
                      />
                      <input 
                        type="text" 
                        value={editingJob.dept}
                        onChange={(e) => setEditingJob({...editingJob, dept: e.target.value})}
                        className="p-2 border rounded"
                      />
                      <input 
                        type="text" 
                        value={editingJob.location}
                        onChange={(e) => setEditingJob({...editingJob, location: e.target.value})}
                        className="p-2 border rounded"
                      />
                      <input 
                        type="text" 
                        value={editingJob.salary}
                        onChange={(e) => setEditingJob({...editingJob, salary: e.target.value})}
                        className="p-2 border rounded"
                      />
                    </div>
                    <div className="space-x-2">
                      <button onClick={handleSaveEdit} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                        Save
                      </button>
                      <button onClick={() => setEditingJob(null)} className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700">
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-lg">{job.title}</h3>
                      <p className="text-gray-600">{job.dept} • {job.location} • {job.salary}</p>
                      <p className="text-blue-600">{job.applications} applications</p>
                    </div>
                    <div className="space-x-2">
                      <button onClick={() => handleEdit(job)} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(job.id)} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruiterJobs;