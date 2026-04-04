const RecruiterDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-purple-600 rounded-3xl p-8 mb-8 text-white">
          <h1 className="text-4xl font-bold mb-4">Welcome Back, Recruiter!</h1>
          <p className="text-xl">Manage your recruitment process and find the best talent</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">12</div>
            <div className="text-gray-600 font-medium">Active Jobs</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">156</div>
            <div className="text-gray-600 font-medium">Applications</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">34</div>
            <div className="text-gray-600 font-medium">Shortlisted</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-orange-600 mb-2">8</div>
            <div className="text-gray-600 font-medium">Hired</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a href="/recruiter/jobs" className="bg-purple-600 text-white p-6 rounded-xl font-medium hover:bg-purple-700">
              Post New Job
            </a>
            <a href="/recruiter/applications" className="bg-blue-600 text-white p-6 rounded-xl font-medium hover:bg-blue-700">
              Review Applications
            </a>
            <a href="/recruiter/jobs" className="bg-green-600 text-white p-6 rounded-xl font-medium hover:bg-green-700">
              Manage Jobs
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruiterDashboard;