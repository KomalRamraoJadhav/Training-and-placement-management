import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX, FiUser, FiLogOut } from 'react-icons/fi';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const getNavItems = () => {
    if (!isAuthenticated) {
      return [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Contact Us', path: '/contact' }
      ];
    }

    switch (user?.role) {
      case 'student':
        return [
          { name: 'Dashboard', path: '/student/dashboard' },
          { name: 'Profile', path: '/student/profile' },
          { name: 'Jobs', path: '/student/jobs' },
          { name: 'Applications', path: '/student/applications' },
          { name: 'Training', path: '/student/training' }
        ];
      case 'recruiter':
        return [
          { name: 'Dashboard', path: '/recruiter/dashboard' },
          { name: 'Post Jobs', path: '/recruiter/jobs' },
          { name: 'Applications', path: '/recruiter/applications' },
          { name: 'Profile', path: '/recruiter/profile' }
        ];
      case 'admin':
        return [
          { name: 'Dashboard', path: '/admin/dashboard' },
          { name: 'Students', path: '/admin/students' },
          { name: 'Companies', path: '/admin/companies' },
          { name: 'Jobs', path: '/admin/jobs' },
          { name: 'Training', path: '/admin/training' },
          { name: 'Reports', path: '/admin/reports' }
        ];
      default:
        return [];
    }
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-purple-600">
              PlacementHub
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {getNavItems().map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors"
              >
                {item.name}
              </Link>
            ))}
            
            {!isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="btn-secondary">Login</Link>
                <Link to="/signup" className="btn-primary">Sign Up</Link>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <FiUser className="text-gray-600" />
                  <span className="text-sm text-gray-600">
                    {user?.full_name || user?.name}
                  </span>
                </div>
                <button 
                  onClick={handleLogout} 
                  className="flex items-center space-x-1 btn-secondary"
                >
                  <FiLogOut />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-purple-600 focus:outline-none"
            >
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-gray-50">
              {getNavItems().map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-purple-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              
              {!isAuthenticated ? (
                <div className="flex flex-col space-y-2 px-3 py-2">
                  <Link to="/login" className="btn-secondary text-center">
                    Login
                  </Link>
                  <Link to="/signup" className="btn-primary text-center">
                    Sign Up
                  </Link>
                </div>
              ) : (
                <div className="px-3 py-2">
                  <p className="text-sm text-gray-600 mb-2">
                    Welcome, {user?.full_name || user?.name}
                  </p>
                  <button onClick={handleLogout} className="btn-secondary w-full">
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;