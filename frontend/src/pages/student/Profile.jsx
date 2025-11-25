import { useState } from 'react';

const StudentProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    gender: '',
    enrollmentNo: '',
    department: '',
    passingYear: '',
    dob: '',
    age: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
    nationality: 'Indian',
    profilePhoto: '',
    linkedinUrl: '',
    githubUrl: '',
    portfolioUrl: '',
    education: [{ level: '', institute: '', startYear: '', endYear: '', percentage: '' }],
    experience: [{ role: '', company: '', startDate: '', endDate: '', description: '' }],
    skills: [''],
    projects: [{ title: '', description: '', technologies: '', link: '' }],
    resumeLinks: [{ fileName: '', url: '' }],
    careerInterests: '',
    preferredJobLocation: '',
    placementStatus: 'REGISTERED'
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleArrayChange = (arrayName, index, field, value) => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: prev[arrayName].map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const addArrayItem = (arrayName, template) => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: [...prev[arrayName], template]
    }));
  };

  const removeArrayItem = (arrayName, index) => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: prev[arrayName].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Profile Data:', formData);
    alert('Profile saved successfully!');
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-8 mb-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 transform translate-x-32 -translate-y-32"></div>
          <div className="relative text-center">
            <h1 className="text-4xl font-bold mb-4">Complete Your <span className="text-yellow-300">Profile</span></h1>
            <p className="text-xl text-purple-100">Build a comprehensive profile to attract top recruiters</p>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <div className="mb-10">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <span className="text-white text-xl">👤</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Personal Information</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 hover:bg-white transition-colors"
                  required
                  disabled={!isEditing}
                />
                <input
                  type="email"
                  placeholder="yourname@example.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 hover:bg-white transition-colors"
                  required
                  disabled={!isEditing}
                />
                <input
                  type="tel"
                  placeholder="+91 9876543210"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                  disabled={!isEditing}
                />
                <select
                  value={formData.gender}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                  disabled={!isEditing}
                >
                  <option value="">Select Gender</option>
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </select>
                <input
                  type="date"
                  value={formData.dob}
                  onChange={(e) => handleInputChange('dob', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                  disabled={!isEditing}
                />
                <input
                  type="number"
                  placeholder="Enter your age"
                  value={formData.age}
                  onChange={(e) => handleInputChange('age', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                  disabled={!isEditing}
                />
                <input
                  type="text"
                  placeholder="e.g., KIT2021CSE045"
                  value={formData.enrollmentNo}
                  onChange={(e) => handleInputChange('enrollmentNo', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
                <select
                  value={formData.department}
                  onChange={(e) => handleInputChange('department', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select Department</option>
                  <option value="CSE">CSE</option>
                  <option value="IT">IT</option>
                  <option value="ECE">ECE</option>
                  <option value="MECH">MECH</option>
                  <option value="CIVIL">CIVIL</option>
                  <option value="ELECTRICAL">ELECTRICAL</option>
                  <option value="OTHER">OTHER</option>
                </select>
                <input
                  type="number"
                  placeholder="2025"
                  value={formData.passingYear}
                  onChange={(e) => handleInputChange('passingYear', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            {/* Address Information */}
            <div className="mb-10">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-br from-green-500 to-green-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <span className="text-white text-xl">🏠</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Address Information</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="House No, Street, Area"
                  value={formData.addressLine1}
                  onChange={(e) => handleInputChange('addressLine1', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Landmark or Apartment Details"
                  value={formData.addressLine2}
                  onChange={(e) => handleInputChange('addressLine2', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="text"
                  placeholder="Enter your city"
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Enter your state"
                  value={formData.state}
                  onChange={(e) => handleInputChange('state', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500"
                  required
                />
                <input
                  type="text"
                  placeholder="400706"
                  value={formData.pincode}
                  onChange={(e) => handleInputChange('pincode', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Indian"
                  value={formData.nationality}
                  onChange={(e) => handleInputChange('nationality', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
            </div>

            {/* Online Presence */}
            <div className="mb-10">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <span className="text-white text-xl">🌐</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Online Presence</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="url"
                  placeholder="https://image-link.jpg"
                  value={formData.profilePhoto}
                  onChange={(e) => handleInputChange('profilePhoto', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="url"
                  placeholder="https://linkedin.com/in/username"
                  value={formData.linkedinUrl}
                  onChange={(e) => handleInputChange('linkedinUrl', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="url"
                  placeholder="https://github.com/username"
                  value={formData.githubUrl}
                  onChange={(e) => handleInputChange('githubUrl', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="url"
                  placeholder="https://yourportfolio.com"
                  value={formData.portfolioUrl}
                  onChange={(e) => handleInputChange('portfolioUrl', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            {/* Education */}
            <div className="mb-10">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-br from-red-500 to-red-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <span className="text-white text-xl">🎓</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Education Details</h2>
              </div>
              {formData.education.map((edu, index) => (
                <div key={index} className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-2xl mb-6 border border-red-200">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium">Education {index + 1}</h3>
                    {formData.education.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeArrayItem('education', index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="e.g., BTECH, HSC, SSC"
                      value={edu.level}
                      onChange={(e) => handleArrayChange('education', index, 'level', e.target.value)}
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500"
                    />
                    <input
                      type="text"
                      placeholder="Institute Name"
                      value={edu.institute}
                      onChange={(e) => handleArrayChange('education', index, 'institute', e.target.value)}
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500"
                    />
                    <input
                      type="number"
                      placeholder="Start Year"
                      value={edu.startYear}
                      onChange={(e) => handleArrayChange('education', index, 'startYear', e.target.value)}
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500"
                    />
                    <input
                      type="number"
                      placeholder="End Year"
                      value={edu.endYear}
                      onChange={(e) => handleArrayChange('education', index, 'endYear', e.target.value)}
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500"
                    />
                    <input
                      type="number"
                      placeholder="Percentage/CGPA"
                      value={edu.percentage}
                      onChange={(e) => handleArrayChange('education', index, 'percentage', e.target.value)}
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayItem('education', { level: '', institute: '', startYear: '', endYear: '', percentage: '' })}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Add Education
              </button>
            </div>

            {/* Skills */}
            <div className="mb-10">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <span className="text-white text-xl">🧠</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Skills</h2>
              </div>
              {formData.skills.map((skill, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="e.g., Java, React, Spring Boot, SQL"
                    value={skill}
                    onChange={(e) => {
                      const newSkills = [...formData.skills];
                      newSkills[index] = e.target.value;
                      setFormData(prev => ({ ...prev, skills: newSkills }));
                    }}
                    className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                  />
                  {formData.skills.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayItem('skills', index)}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayItem('skills', '')}
                className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
              >
                Add Skill
              </button>
            </div>

            {/* Resume Upload */}
            <div className="mb-10">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <span className="text-white text-xl">📄</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Resume Upload</h2>
              </div>
              {formData.resumeLinks.map((resume, index) => (
                <div key={index} className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-2xl mb-6 border border-indigo-200">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium">Resume {index + 1}</h3>
                    {formData.resumeLinks.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeArrayItem('resumeLinks', index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="File name (e.g., Resume.pdf)"
                      value={resume.fileName}
                      onChange={(e) => handleArrayChange('resumeLinks', index, 'fileName', e.target.value)}
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                    <div className="flex gap-4">
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const fakeUrl = `https://storage.example.com/resumes/${file.name}`;
                            handleArrayChange('resumeLinks', index, 'url', fakeUrl);
                            if (!resume.fileName) {
                              handleArrayChange('resumeLinks', index, 'fileName', file.name);
                            }
                          }
                        }}
                        className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                      />
                      <span className="text-sm text-gray-500 self-center">OR</span>
                      <input
                        type="url"
                        placeholder="Paste URL link"
                        value={resume.url}
                        onChange={(e) => handleArrayChange('resumeLinks', index, 'url', e.target.value)}
                        className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    {resume.url && (
                      <div className="text-sm text-green-600">
                        ✓ Resume uploaded: {resume.fileName || 'File'}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayItem('resumeLinks', { fileName: '', url: '' })}
                className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
              >
                Add Another Resume
              </button>
            </div>

            {/* Career Section */}
            <div className="mb-10">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-br from-teal-500 to-teal-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <span className="text-white text-xl">🧭</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Career Preferences</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="e.g., Full Stack Developer, Data Science, Cloud"
                  value={formData.careerInterests}
                  onChange={(e) => handleInputChange('careerInterests', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-500"
                />
                <input
                  type="text"
                  placeholder="e.g., Mumbai, Pune, Bangalore"
                  value={formData.preferredJobLocation}
                  onChange={(e) => handleInputChange('preferredJobLocation', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-500"
                />
                <select
                  value={formData.placementStatus}
                  onChange={(e) => handleInputChange('placementStatus', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-500"
                >
                  <option value="REGISTERED">REGISTERED</option>
                  <option value="ELIGIBLE">ELIGIBLE</option>
                  <option value="SHORTLISTED">SHORTLISTED</option>
                  <option value="INTERVIEWING">INTERVIEWING</option>
                  <option value="SELECTED">SELECTED</option>
                  <option value="REJECTED">REJECTED</option>
                </select>
              </div>
            </div>

            <div className="text-center pt-8 border-t border-gray-200">
              {isEditing ? (
                <div className="space-x-4">
                  <button
                    type="submit"
                    className="px-12 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-bold text-lg rounded-2xl hover:from-green-700 hover:to-green-800 transition-all transform hover:scale-105 shadow-lg"
                  >
                    Save Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-12 py-4 bg-gradient-to-r from-gray-500 to-gray-600 text-white font-bold text-lg rounded-2xl hover:from-gray-600 hover:to-gray-700 transition-all transform hover:scale-105 shadow-lg"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleEdit}
                  className="px-12 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-lg rounded-2xl hover:from-purple-700 hover:to-indigo-700 transition-all transform hover:scale-105 shadow-lg"
                >
                  Edit Profile
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;