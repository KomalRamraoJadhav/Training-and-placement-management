import React, { useState } from 'react';

const AdminInquiries = () => {
  const [inquiries, setInquiries] = useState([
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+91 9876543210',
      subject: 'Placement Process Query',
      message: 'I would like to know more about the placement process and eligibility criteria.',
      date: '2024-01-15',
      status: 'PENDING'
    },
    {
      id: 2,
      name: 'Sarah Wilson',
      email: 'sarah@company.com',
      phone: '+91 9876543211',
      subject: 'Company Registration',
      message: 'We are interested in registering our company for campus recruitment.',
      date: '2024-01-14',
      status: 'RESOLVED'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@example.com',
      phone: '+91 9876543212',
      subject: 'Training Programs',
      message: 'Can you provide information about available training programs?',
      date: '2024-01-13',
      status: 'IN_PROGRESS'
    }
  ]);

  const handleStatusChange = (id, newStatus) => {
    setInquiries(inquiries.map(inquiry => 
      inquiry.id === id ? {...inquiry, status: newStatus} : inquiry
    ));
    alert(`Inquiry status updated to ${newStatus}`);
  };

  const handleDelete = (id) => {
    if(confirm('Are you sure you want to delete this inquiry?')) {
      setInquiries(inquiries.filter(inquiry => inquiry.id !== id));
      alert('Inquiry deleted successfully!');
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'RESOLVED': return 'bg-green-100 text-green-800';
      case 'IN_PROGRESS': return 'bg-blue-100 text-blue-800';
      default: return 'bg-yellow-100 text-yellow-800';
    }
  };

  const stats = {
    total: inquiries.length,
    pending: inquiries.filter(i => i.status === 'PENDING').length,
    inProgress: inquiries.filter(i => i.status === 'IN_PROGRESS').length,
    resolved: inquiries.filter(i => i.status === 'RESOLVED').length
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-3xl p-8 mb-8 text-white">
          <h1 className="text-4xl font-bold mb-4">Contact Inquiries</h1>
          <p className="text-xl">Manage and respond to contact form submissions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">{stats.total}</div>
            <div className="text-gray-600 font-medium">Total Inquiries</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-yellow-600 mb-2">{stats.pending}</div>
            <div className="text-gray-600 font-medium">Pending</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">{stats.inProgress}</div>
            <div className="text-gray-600 font-medium">In Progress</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">{stats.resolved}</div>
            <div className="text-gray-600 font-medium">Resolved</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">Inquiry List</h2>
          </div>
          
          {inquiries.map((inquiry) => (
            <div key={inquiry.id} className="p-6 border-b hover:bg-gray-50">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">{inquiry.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(inquiry.status)}`}>
                      {inquiry.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-purple-600 font-medium mb-2">{inquiry.subject}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <p className="text-gray-600">📧 {inquiry.email}</p>
                    <p className="text-gray-600">📞 {inquiry.phone}</p>
                    <p className="text-gray-600">📅 {inquiry.date}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <h4 className="font-semibold mb-2">Message:</h4>
                    <p className="text-gray-700">{inquiry.message}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2 flex-wrap">
                {inquiry.status !== 'IN_PROGRESS' && (
                  <button 
                    onClick={() => handleStatusChange(inquiry.id, 'IN_PROGRESS')}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    Mark In Progress
                  </button>
                )}
                
                {inquiry.status !== 'RESOLVED' && (
                  <button 
                    onClick={() => handleStatusChange(inquiry.id, 'RESOLVED')}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Mark Resolved
                  </button>
                )}
                
                {inquiry.status !== 'PENDING' && (
                  <button 
                    onClick={() => handleStatusChange(inquiry.id, 'PENDING')}
                    className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700"
                  >
                    Mark Pending
                  </button>
                )}
                
                <button 
                  onClick={() => window.open(`mailto:${inquiry.email}?subject=Re: ${inquiry.subject}`)}
                  className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
                >
                  Reply via Email
                </button>
                
                <button 
                  onClick={() => handleDelete(inquiry.id)}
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

export default AdminInquiries;