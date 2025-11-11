import { authAPI, ridesAPI, driverAPI, walletAPI, userAPI, supportAPI } from '../config/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

class BackendService {
  // Authentication Services
  async login(email, password) {
    try {
      const response = await authAPI.login({ email, password });
      const { token, user } = response.data;
      
      await AsyncStorage.setItem('authToken', token);
      await AsyncStorage.setItem('userEmail', user.email);
      await AsyncStorage.setItem('userProfile', JSON.stringify(user));
      
      return { success: true, user, token };
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        error: error.response?.data?.message || 'Login failed' 
      };
    }
  }

  async register(userData) {
    try {
      const response = await authAPI.register(userData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Registration failed' 
      };
    }
  }

  async logout() {
    try {
      await authAPI.logout();
      await AsyncStorage.multiRemove(['authToken', 'userEmail', 'userProfile']);
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      // Clear local storage even if API call fails
      await AsyncStorage.multiRemove(['authToken', 'userEmail', 'userProfile']);
      return { success: true };
    }
  }

  // Ride Services
  async bookRide(rideData) {
    try {
      const response = await ridesAPI.bookRide(rideData);
      return { success: true, ride: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to book ride' 
      };
    }
  }

  async getUserRides(status = null) {
    try {
      const params = status ? { status } : {};
      const response = await ridesAPI.getRides(params);
      return { success: true, rides: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to fetch rides' 
      };
    }
  }

  async getRideDetails(rideId) {
    try {
      const response = await ridesAPI.getRideById(rideId);
      return { success: true, ride: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to fetch ride details' 
      };
    }
  }

  async cancelRide(rideId) {
    try {
      const response = await ridesAPI.cancelRide(rideId);
      return { success: true, ride: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to cancel ride' 
      };
    }
  }

  // Driver Services
  async getAvailableRides() {
    try {
      const response = await driverAPI.getAvailableRides();
      return { success: true, rides: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to fetch available rides' 
      };
    }
  }

  async acceptRide(rideId) {
    try {
      const response = await driverAPI.acceptRide(rideId);
      return { success: true, ride: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to accept ride' 
      };
    }
  }

  async updateDriverLocation(latitude, longitude) {
    try {
      const response = await driverAPI.updateLocation({ latitude, longitude });
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to update location' 
      };
    }
  }

  // Wallet Services
  async getWalletBalance() {
    try {
      const response = await walletAPI.getBalance();
      return { success: true, balance: response.data.balance };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to fetch wallet balance' 
      };
    }
  }

  async addMoneyToWallet(amount, paymentMethodId) {
    try {
      const response = await walletAPI.addMoney(amount, paymentMethodId);
      return { success: true, transaction: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to add money to wallet' 
      };
    }
  }

  async getTransactionHistory(limit = 20, offset = 0) {
    try {
      const response = await walletAPI.getTransactions({ limit, offset });
      return { success: true, transactions: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to fetch transactions' 
      };
    }
  }

  // User Profile Services
  async getUserProfile() {
    try {
      const response = await userAPI.getProfile();
      return { success: true, profile: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to fetch profile' 
      };
    }
  }

  async updateUserProfile(profileData) {
    try {
      const response = await userAPI.updateProfile(profileData);
      await AsyncStorage.setItem('userProfile', JSON.stringify(response.data));
      return { success: true, profile: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to update profile' 
      };
    }
  }

  // Support Services
  async createSupportTicket(subject, message, category) {
    try {
      const response = await supportAPI.createTicket({ subject, message, category });
      return { success: true, ticket: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to create support ticket' 
      };
    }
  }

  // Offline/Mock Services for Development
  async mockLogin(email, password) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockUser = {
      id: '1',
      email: email,
      name: email.split('@')[0],
      phone: '+1 (555) 123-4567',
      avatar: null,
      rating: 4.8,
      totalRides: 156,
      memberSince: '2023-01-15'
    };

    const mockToken = `mock_token_${Date.now()}`;
    
    await AsyncStorage.setItem('authToken', mockToken);
    await AsyncStorage.setItem('userEmail', email);
    await AsyncStorage.setItem('userProfile', JSON.stringify(mockUser));
    
    return { success: true, user: mockUser, token: mockToken };
  }

  async mockBookRide(rideData) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockRide = {
      id: `ride_${Date.now()}`,
      ...rideData,
      status: 'searching',
      createdAt: new Date().toISOString(),
      estimatedArrival: new Date(Date.now() + 10 * 60000).toISOString(),
      fare: rideData.vehicle?.price || '$25.00'
    };
    
    return { success: true, ride: mockRide };
  }
}

export default new BackendService();