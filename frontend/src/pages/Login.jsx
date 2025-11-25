import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import { TextField, Button, FormControl, FormLabel, RadioGroup, FormControlLabel, Radio, Paper, Typography, Alert } from '@mui/material';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'student'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await authAPI.login(formData.email, formData.password, formData.role);
      login(response.user);

      switch (formData.role) {
        case 'student':
          navigate('/student/dashboard');
          break;
        case 'recruiter':
          navigate('/recruiter/dashboard');
          break;
        case 'admin':
          navigate('/admin/dashboard');
          break;
        default:
          navigate('/');
      }
    } catch (error) {
      setError('Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Typography variant="h4" className="text-white font-bold">
                P
              </Typography>
            </div>
            <Typography variant="h4" component="h2" className="font-bold text-gray-900 mb-2">
              Welcome Back
            </Typography>
            <Typography variant="body1" className="text-gray-600">
              Sign in to your account or{' '}
              <Link to="/signup" className="font-medium text-blue-600 hover:text-blue-800 underline">
                create a new account
              </Link>
            </Typography>
          </div>
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <Alert severity="error" className="mb-4">
                {error}
              </Alert>
            )}

            <FormControl component="fieldset" className="w-full">
              <FormLabel component="legend" className="text-gray-700 font-medium mb-3">Login as</FormLabel>
              <RadioGroup
                row
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="justify-center"
              >
                <FormControlLabel value="student" control={<Radio />} label="Student" />
                <FormControlLabel value="recruiter" control={<Radio />} label="Recruiter" />
                <FormControlLabel value="admin" control={<Radio />} label="Admin" />
              </RadioGroup>
            </FormControl>

            <TextField
              fullWidth
              label="Email address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              variant="outlined"
            />

            <TextField
              fullWidth
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
              variant="outlined"
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={isLoading}
              size="large"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg"
            >
              {isLoading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <Typography variant="subtitle2" className="font-medium text-gray-900 mb-2">
              Demo Credentials:
            </Typography>
            <div className="text-xs text-gray-600 space-y-1">
              <p><strong>Student:</strong> student@demo.com / password</p>
              <p><strong>Recruiter:</strong> recruiter@demo.com / password</p>
              <p><strong>Admin:</strong> admin@demo.com / password</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;