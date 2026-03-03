// Mock API service for development
const API_BASE_URL = 'http://localhost:3000/api';

// Mock users data
let users = [
  {
    id: 1,
    email: 'admin@example.com',
    password: 'password123',
    name: 'Admin User'
  },
  {
    id: 2,
    email: 'user@example.com',
    password: 'userpass',
    name: 'Regular User'
  }
];

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock login function
export const login = async (email, password) => {
  await delay(500); // Simulate network delay
  
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    throw new Error('Invalid email or password');
  }
  
  // Return mock token and user data
  return {
    token: `mock_token_${user.id}_${Date.now()}`,
    user: {
      id: user.id,
      email: user.email,
      name: user.name
    }
  };
};

// Mock register function
export const register = async (userData) => {
  await delay(500); // Simulate network delay
  
  const existingUser = users.find(u => u.email === userData.email);
  
  if (existingUser) {
    throw new Error('Email already registered');
  }
  
  const newUser = {
    id: users.length + 1,
    ...userData
  };
  
  users.push(newUser);
  
  return {
    token: `mock_token_${newUser.id}_${Date.now()}`,
    user: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name
    }
  };
};

// Mock forgot password function
export const forgotPassword = async (email) => {
  await delay(500); // Simulate network delay
  
  const user = users.find(u => u.email === email);
  
  if (!user) {
    throw new Error('Email not found');
  }
  
  // In a real app, this would send an email
  return { message: 'Password reset link sent to your email' };
};