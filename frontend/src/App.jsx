import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import StudentDashboard from './pages/student/Dashboard';
import StudentProfile from './pages/student/Profile';
import StudentJobs from './pages/student/Jobs';
import StudentApplications from './pages/student/Applications';
import StudentTraining from './pages/student/Training';
import RecruiterJobs from './pages/recruiter/Jobs';
import RecruiterApplications from './pages/recruiter/Applications';
import RecruiterProfile from './pages/recruiter/Profile';
import AdminDashboard from './pages/admin/Dashboard';
import AdminStudents from './pages/admin/Students';
import AdminCompanies from './pages/admin/Companies';
import AdminJobs from './pages/admin/Jobs';
import AdminTraining from './pages/admin/Training';
import AdminInquiries from './pages/admin/Inquiries';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/contact" element={<Contact />} />
              
              <Route path="/student/dashboard" element={<StudentDashboard />} />
              <Route path="/student/profile" element={<StudentProfile />} />
              <Route path="/student/jobs" element={<StudentJobs />} />
              <Route path="/student/applications" element={<StudentApplications />} />
              <Route path="/student/training" element={<StudentTraining />} />
              
              <Route path="/recruiter/dashboard" element={<div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-8"><div className="max-w-7xl mx-auto px-4"><div className="relative bg-gradient-to-r from-purple-600 to-purple-800 rounded-3xl p-8 mb-8 text-white overflow-hidden"><div className="absolute inset-0 bg-black opacity-10"></div><div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 transform translate-x-32 -translate-y-32"></div><div className="relative"><h1 className="text-4xl font-bold mb-2">Welcome back, <span className="text-yellow-300">Sarah Johnson!</span></h1><p className="text-xl text-purple-100 mb-6">Ready to find the best talent for your company?</p><div className="flex items-center space-x-6"><div className="text-center"><div className="text-2xl font-bold">Company Score: 92%</div></div><div className="text-center"><div className="text-2xl font-bold">Active Jobs: 12</div></div></div></div></div><div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"><div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"><div className="text-3xl font-bold text-purple-600 mb-2">12</div><div className="text-gray-600 font-medium">Active Jobs</div></div><div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"><div className="text-3xl font-bold text-blue-600 mb-2">156</div><div className="text-gray-600 font-medium">Applications</div></div><div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"><div className="text-3xl font-bold text-green-600 mb-2">34</div><div className="text-gray-600 font-medium">Shortlisted</div></div><div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"><div className="text-3xl font-bold text-orange-600 mb-2">92%</div><div className="text-gray-600 font-medium">Company Score</div></div></div><div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8"><div className="bg-white rounded-2xl shadow-lg p-6"><div className="flex items-center justify-between mb-6"><h2 className="text-xl font-bold text-gray-900">Recent Applications</h2><a href="/recruiter/applications" className="text-purple-600 hover:text-purple-800 font-medium">View All</a></div><div className="space-y-4">{[{name:'Alex Johnson',job:'Software Engineer',company:'Tech Corp',date:'1/15/2024',status:'Pending'},{name:'Sarah Wilson',job:'Product Manager',company:'Innovation Ltd',date:'1/14/2024',status:'Shortlisted'}].map((app,i)=>(<div key={i} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"><div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">{app.name.charAt(0)}</div><div className="flex-1"><h3 className="font-semibold text-gray-900">{app.job}</h3><p className="text-sm text-gray-600">{app.name} • Applied {app.date}</p></div><span className={`px-3 py-1 rounded-full text-xs font-semibold ${app.status==='Shortlisted'?'bg-blue-100 text-blue-800':'bg-gray-100 text-gray-800'}`}>{app.status}</span></div>))}</div></div><div className="bg-white rounded-2xl shadow-lg p-6"><h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2><div className="space-y-4"><a href="/recruiter/jobs" className="flex items-center space-x-4 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors group"><div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center group-hover:bg-purple-700 transition-colors"><span className="text-white text-xl">💼</span></div><div><h3 className="font-semibold text-gray-900">Post New Job</h3><p className="text-sm text-gray-600">Create and publish job openings</p></div></a><a href="/recruiter/applications" className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors group"><div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-700 transition-colors"><span className="text-white text-xl">👥</span></div><div><h3 className="font-semibold text-gray-900">Review Applications</h3><p className="text-sm text-gray-600">Manage candidate applications</p></div></a><a href="/recruiter/profile" className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors group"><div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center group-hover:bg-green-700 transition-colors"><span className="text-white text-xl">⚙️</span></div><div><h3 className="font-semibold text-gray-900">Update Profile</h3><p className="text-sm text-gray-600">Manage company information</p></div></a></div></div></div></div></div>} />
              <Route path="/recruiter/jobs" element={<RecruiterJobs />} />
              <Route path="/recruiter/applications" element={<RecruiterApplications />} />
              <Route path="/recruiter/profile" element={<RecruiterProfile />} />
              
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/students" element={<AdminStudents />} />
              <Route path="/admin/companies" element={<AdminCompanies />} />
              <Route path="/admin/jobs" element={<AdminJobs />} />
              <Route path="/admin/training" element={<AdminTraining />} />
              <Route path="/admin/inquiries" element={<AdminInquiries />} />
              
              <Route path="*" element={<div className="p-8"><h1>404 - Page Not Found</h1></div>} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;