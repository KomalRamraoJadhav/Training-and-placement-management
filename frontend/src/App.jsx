import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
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
import AdminDashboard from './pages/admin/Dashboard';
import AdminStudents from './pages/admin/Students';
import AdminCompanies from './pages/admin/Companies';
import AdminJobs from './pages/admin/Jobs';
import AdminTraining from './pages/admin/Training';


const theme = createTheme({
  palette: {
    primary: {
      main: '#7c3aed',
    },
    secondary: {
      main: '#f59e0b',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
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
                
                {/* Student Routes */}
                <Route path="/student/dashboard" element={<StudentDashboard />} />
                <Route path="/student/profile" element={<StudentProfile />} />
                <Route path="/student/jobs" element={<StudentJobs />} />
                <Route path="/student/applications" element={<StudentApplications />} />
                <Route path="/student/training" element={<StudentTraining />} />
                
                {/* Recruiter Routes */}
                <Route path="/recruiter/dashboard" element={<div className="p-8 bg-emerald-100"><h1 className="text-4xl font-bold text-emerald-600">Recruiter Dashboard</h1><p className="text-xl mt-4">Welcome to your recruitment dashboard!</p><div className="grid grid-cols-4 gap-4 mt-8"><div className="bg-white p-6 rounded-lg shadow"><h3 className="text-2xl font-bold text-emerald-600">12</h3><p>Active Jobs</p></div><div className="bg-white p-6 rounded-lg shadow"><h3 className="text-2xl font-bold text-blue-600">156</h3><p>Applications</p></div><div className="bg-white p-6 rounded-lg shadow"><h3 className="text-2xl font-bold text-purple-600">34</h3><p>Shortlisted</p></div><div className="bg-white p-6 rounded-lg shadow"><h3 className="text-2xl font-bold text-orange-600">8</h3><p>Hired</p></div></div></div>} />
                <Route path="/recruiter/jobs" element={<RecruiterJobs />} />
                <Route path="/recruiter/applications" element={(() => {
                  const [applications, setApplications] = React.useState([
                    {id:1,student:'John Doe',job:'Software Engineer',status:'PENDING',email:'john@example.com'},
                    {id:2,student:'Jane Smith',job:'Product Manager',status:'SHORTLISTED',email:'jane@example.com'},
                    {id:3,student:'Mike Johnson',job:'Data Analyst',status:'PENDING',email:'mike@example.com'}
                  ]);
                  
                  const handleAction = (id, action) => {
                    if (action === 'shortlist') {
                      setApplications(prev => prev.map(app => 
                        app.id === id ? {...app, status: 'SHORTLISTED'} : app
                      ));
                      // Update localStorage for student dashboard
                      const storedApps = JSON.parse(localStorage.getItem('applications') || '[]');
                      const updatedApps = storedApps.map(app => 
                        app.id === id ? {...app, status: 'SHORTLISTED'} : app
                      );
                      localStorage.setItem('applications', JSON.stringify(updatedApps));
                    } else if (action === 'reject') {
                      setApplications(prev => prev.map(app => 
                        app.id === id ? {...app, status: 'REJECTED'} : app
                      ));
                      const storedApps = JSON.parse(localStorage.getItem('applications') || '[]');
                      const updatedApps = storedApps.map(app => 
                        app.id === id ? {...app, status: 'REJECTED'} : app
                      );
                      localStorage.setItem('applications', JSON.stringify(updatedApps));
                    } else if (action === 'select') {
                      setApplications(prev => prev.map(app => 
                        app.id === id ? {...app, status: 'SELECTED'} : app
                      ));
                      const storedApps = JSON.parse(localStorage.getItem('applications') || '[]');
                      const updatedApps = storedApps.map(app => 
                        app.id === id ? {...app, status: 'SELECTED'} : app
                      );
                      localStorage.setItem('applications', JSON.stringify(updatedApps));
                    } else if (action === 'resume') {
                      window.open('data:text/html,<html><body><h1>Resume - ' + applications.find(a=>a.id===id)?.student + '</h1><p>Experience: 2 years</p><p>Skills: React, Node.js, Python</p><p>Education: B.Tech CSE</p></body></html>', '_blank');
                    }
                  };
                  
                  return (
                    <div className="min-h-screen bg-gray-50 p-8">
                      <div className="max-w-7xl mx-auto">
                        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg p-8 mb-8 text-white">
                          <h1 className="text-4xl font-bold mb-4">Job Applications</h1>
                          <p className="text-xl">Review and manage candidate applications</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                          <div className="bg-white p-6 rounded-lg shadow">
                            <h3 className="text-3xl font-bold text-emerald-600">{applications.length}</h3>
                            <p className="text-gray-600">Total Applications</p>
                          </div>
                          <div className="bg-white p-6 rounded-lg shadow">
                            <h3 className="text-3xl font-bold text-blue-600">{applications.filter(a=>a.status==='SHORTLISTED').length}</h3>
                            <p className="text-gray-600">Shortlisted</p>
                          </div>
                          <div className="bg-white p-6 rounded-lg shadow">
                            <h3 className="text-3xl font-bold text-red-600">{applications.filter(a=>a.status==='REJECTED').length}</h3>
                            <p className="text-gray-600">Rejected</p>
                          </div>
                          <div className="bg-white p-6 rounded-lg shadow">
                            <h3 className="text-3xl font-bold text-green-600">{applications.filter(a=>a.status==='SELECTED').length}</h3>
                            <p className="text-gray-600">Selected</p>
                          </div>
                        </div>
                        <div className="bg-white rounded-lg shadow overflow-hidden">
                          <div className="p-6 border-b">
                            <h2 className="text-2xl font-bold">Applications List</h2>
                          </div>
                          {applications.map((app) => (
                            <div key={app.id} className="p-6 border-b hover:bg-gray-50">
                              <div className="flex justify-between items-start">
                                <div>
                                  <h3 className="text-xl font-bold">{app.student}</h3>
                                  <p className="text-emerald-600">Applied for: {app.job}</p>
                                  <p className="text-gray-600">{app.email}</p>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                  app.status === 'SHORTLISTED' ? 'bg-blue-100 text-blue-800' :
                                  app.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                                  app.status === 'SELECTED' ? 'bg-green-100 text-green-800' :
                                  'bg-gray-100 text-gray-800'
                                }`}>
                                  {app.status}
                                </span>
                              </div>
                              <div className="mt-4 flex gap-2">
                                <button 
                                  onClick={() => handleAction(app.id, 'resume')}
                                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                                >
                                  View Resume
                                </button>
                                <button 
                                  onClick={() => handleAction(app.id, 'shortlist')}
                                  className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700"
                                  disabled={app.status === 'SHORTLISTED'}
                                >
                                  Shortlist
                                </button>
                                <button 
                                  onClick={() => handleAction(app.id, 'reject')}
                                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                                  disabled={app.status === 'REJECTED'}
                                >
                                  Reject
                                </button>
                                <button 
                                  onClick={() => handleAction(app.id, 'select')}
                                  className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
                                  disabled={app.status === 'SELECTED'}
                                >
                                  Select
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()} />
                <Route path="/recruiter/candidates" element={<div className="min-h-screen bg-gray-50 p-8"><div className="max-w-7xl mx-auto"><div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg p-8 mb-8 text-white"><h1 className="text-4xl font-bold mb-4">Browse Candidates</h1><p className="text-xl">Discover talented students for your organization</p></div><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{[{id:1,name:'Alex Johnson',department:'CSE',cgpa:8.5,skills:['React','Node.js','Python'],location:'Mumbai'},{id:2,name:'Sarah Wilson',department:'IT',cgpa:9.1,skills:['Java','Spring Boot','MySQL'],location:'Pune'},{id:3,name:'Michael Chen',department:'CSE',cgpa:8.8,skills:['Python','Django','PostgreSQL'],location:'Bangalore'}].map((candidate)=>(<div key={candidate.id} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow"><div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-6 text-white rounded-t-lg"><h3 className="text-xl font-bold">{candidate.name}</h3><p className="text-emerald-100">{candidate.department} • CGPA: {candidate.cgpa}</p></div><div className="p-6"><div className="mb-4"><p className="text-gray-600 mb-2">📍 {candidate.location}</p></div><div className="mb-6"><h4 className="font-semibold text-gray-900 mb-3">Skills</h4><div className="flex flex-wrap gap-2">{candidate.skills.map((skill,index)=>(<span key={index} className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full">{skill}</span>))}</div></div><div className="flex space-x-3"><button onClick={()=>alert(`Viewing profile for ${candidate.name}`)} className="flex-1 bg-emerald-600 text-white py-3 px-4 rounded-lg hover:bg-emerald-700">View Profile</button><button onClick={()=>alert(`Contacting ${candidate.name}`)} className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">📧</button></div></div></div>))}</div></div></div>} />
                <Route path="/recruiter/analytics" element={<div className="p-8 bg-purple-100"><h1 className="text-4xl font-bold text-purple-600">Recruiter Analytics</h1><p className="text-xl mt-4">View your recruitment analytics and performance metrics.</p></div>} />
                <Route path="/recruiter/profile" element={<div className="min-h-screen bg-gray-50 p-8"><div className="max-w-4xl mx-auto"><div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg p-8 mb-8 text-white"><h1 className="text-4xl font-bold mb-4">Company Profile</h1><p className="text-xl">Manage your company information and settings</p></div><div className="bg-white rounded-lg shadow p-8"><div className="grid grid-cols-1 md:grid-cols-2 gap-6"><div><label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label><input type="text" defaultValue="Tech Solutions Inc." className="w-full p-3 border rounded-lg"/></div><div><label className="block text-sm font-medium text-gray-700 mb-2">Industry</label><input type="text" defaultValue="Information Technology" className="w-full p-3 border rounded-lg"/></div><div><label className="block text-sm font-medium text-gray-700 mb-2">Location</label><input type="text" defaultValue="Mumbai, India" className="w-full p-3 border rounded-lg"/></div><div><label className="block text-sm font-medium text-gray-700 mb-2">Company Size</label><select className="w-full p-3 border rounded-lg"><option>50-100 employees</option><option>100-500 employees</option><option>500+ employees</option></select></div><div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-2">Company Description</label><textarea rows="4" defaultValue="Leading technology company focused on innovative solutions..." className="w-full p-3 border rounded-lg"></textarea></div></div><div className="mt-8 flex space-x-4"><button onClick={()=>alert('Profile saved successfully!')} className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700">Save Changes</button><button className="bg-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-400">Cancel</button></div></div></div></div>} />
                
                {/* Admin Routes */}
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/students" element={<AdminStudents />} />
                <Route path="/admin/companies" element={<AdminCompanies />} />
                <Route path="/admin/jobs" element={<AdminJobs />} />
                <Route path="/admin/training" element={<AdminTraining />} />

                
                <Route path="*" element={<div className="p-8"><h1>404 - Page Not Found</h1></div>} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;