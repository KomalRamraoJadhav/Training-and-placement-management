import { students, studentDetails, companies, jobs, applications, admins, trainings } from './mockData.js';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Authentication API
export const authAPI = {
  login: async (email, password, role) => {
    await delay(500);
    
    let user = null;
    switch (role) {
      case 'student':
        user = students.find(s => s.email === email && s.password === password);
        if (user) {
          const details = studentDetails.find(sd => sd.id === user.id);
          user = { ...user, details, role };
        }
        break;
      case 'recruiter':
        user = companies.find(c => c.email === email);
        if (user) user = { ...user, role };
        break;
      case 'admin':
        user = admins.find(a => a.email === email && a.password === password);
        if (user) user = { ...user, role };
        break;
    }
    
    if (user) {
      return { success: true, user };
    }
    throw new Error('Invalid credentials');
  },

  signup: async (userData, role) => {
    await delay(800);
    
    // Check if email already exists
    const emailExists = 
      students.some(s => s.email === userData.email) ||
      companies.some(c => c.email === userData.email) ||
      admins.some(a => a.email === userData.email);
    
    if (emailExists) {
      throw new Error('Email already exists');
    }
    
    // Simulate successful signup
    return { success: true, message: 'Account created successfully' };
  }
};

// Students API
export const studentsAPI = {
  getProfile: async (id) => {
    await delay(300);
    const student = students.find(s => s.id === id);
    const details = studentDetails.find(sd => sd.id === id);
    return student ? { ...student, details } : null;
  },

  updateProfile: async (id, data) => {
    await delay(500);
    return { success: true, message: 'Profile updated successfully' };
  },

  deleteAccount: async (id) => {
    await delay(500);
    return { success: true, message: 'Account deleted successfully' };
  }
};

// Jobs API
export const jobsAPI = {
  getAll: async () => {
    await delay(300);
    return jobs.map(job => ({
      ...job,
      company: companies.find(c => c.id === job.company_id)
    }));
  },

  create: async (jobData) => {
    await delay(500);
    return { success: true, message: 'Job posted successfully' };
  },

  update: async (id, data) => {
    await delay(500);
    return { success: true, message: 'Job updated successfully' };
  },

  delete: async (id) => {
    await delay(500);
    return { success: true, message: 'Job deleted successfully' };
  }
};

// Applications API
export const applicationsAPI = {
  getByStudent: async (studentId) => {
    await delay(300);
    return applications
      .filter(a => a.student_id === studentId)
      .map(app => ({
        ...app,
        job: {
          ...jobs.find(j => j.id === app.job_id),
          company: companies.find(c => c.id === jobs.find(j => j.id === app.job_id)?.company_id)
        }
      }));
  },

  create: async (applicationData) => {
    await delay(500);
    return { success: true, message: 'Application submitted successfully' };
  },

  updateStatus: async (id, status) => {
    await delay(500);
    return { success: true, message: 'Application status updated' };
  },

  delete: async (id) => {
    await delay(500);
    return { success: true, message: 'Application cancelled' };
  }
};

// Training API
export const trainingAPI = {
  getAll: async () => {
    await delay(300);
    return trainings;
  },

  create: async (trainingData) => {
    await delay(500);
    return { success: true, message: 'Training created successfully' };
  },

  update: async (id, data) => {
    await delay(500);
    return { success: true, message: 'Training updated successfully' };
  },

  delete: async (id) => {
    await delay(500);
    return { success: true, message: 'Training deleted successfully' };
  },

  register: async (studentId, trainingId) => {
    await delay(500);
    return { success: true, message: 'Registered for training successfully' };
  }
};