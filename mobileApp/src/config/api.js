import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Backend API Configuration
const API_BASE_URL = __DEV__ 
  ? 'http://localhost:3000/api'  // Development
  : 'https://swifft-api.herokuapp.com/api';  // Production

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error getting auth token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expired, clear storage and redirect to login
      await AsyncStorage.multiRemove(['authToken', 'userEmail']);
    }
    return Promise.reject(error);
  }
);

// API endpoints
export const authAPI = {
  login: (credentials) => apiClient.post('/auth/login', credentials),
  register: (userData) => apiClient.post('/auth/register', userData),
  logout: () => apiClient.post('/auth/logout'),
  refreshToken: () => apiClient.post('/auth/refresh'),
};

export const ridesAPI = {
  bookRide: (rideData) => apiClient.post('/rides/book', rideData),
  getRides: (params) => apiClient.get('/rides', { params }),
  getRideById: (id) => apiClient.get(`/rides/${id}`),
  cancelRide: (id) => apiClient.patch(`/rides/${id}/cancel`),
  rateRide: (id, rating) => apiClient.patch(`/rides/${id}/rate`, { rating }),
};

export const driverAPI = {
  getAvailableRides: () => apiClient.get('/driver/available-rides'),
  acceptRide: (rideId) => apiClient.post(`/driver/accept-ride/${rideId}`),
  updateLocation: (location) => apiClient.patch('/driver/location', location),
  updateStatus: (status) => apiClient.patch('/driver/status', { status }),
  getEarnings: (period) => apiClient.get('/driver/earnings', { params: { period } }),
};

export const walletAPI = {
  getBalance: () => apiClient.get('/wallet/balance'),
  addMoney: (amount, paymentMethod) => apiClient.post('/wallet/add-money', { amount, paymentMethod }),
  getTransactions: (params) => apiClient.get('/wallet/transactions', { params }),
  processPayment: (paymentData) => apiClient.post('/wallet/process-payment', paymentData),
};

export const userAPI = {
  getProfile: () => apiClient.get('/user/profile'),
  updateProfile: (userData) => apiClient.patch('/user/profile', userData),
  uploadAvatar: (formData) => apiClient.post('/user/avatar', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
};

export const supportAPI = {
  createTicket: (ticketData) => apiClient.post('/support/tickets', ticketData),
  getTickets: () => apiClient.get('/support/tickets'),
  sendMessage: (ticketId, message) => apiClient.post(`/support/tickets/${ticketId}/messages`, { message }),
};

export default apiClient;