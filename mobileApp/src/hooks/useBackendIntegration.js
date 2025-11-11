import { useState, useEffect, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import BackendService from '../services/BackendService';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Custom hook for authentication
export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const queryClient = useQueryClient();

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      setIsAuthenticated(!!token);
    } catch (error) {
      console.error('Error checking auth status:', error);
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  const loginMutation = useMutation({
    mutationFn: ({ email, password }) => BackendService.login(email, password),
    onSuccess: (data) => {
      if (data.success) {
        setIsAuthenticated(true);
        queryClient.invalidateQueries();
      }
    },
  });

  const logoutMutation = useMutation({
    mutationFn: () => BackendService.logout(),
    onSuccess: () => {
      setIsAuthenticated(false);
      queryClient.clear();
    },
  });

  const login = useCallback((email, password) => {
    return loginMutation.mutateAsync({ email, password });
  }, [loginMutation]);

  const logout = useCallback(() => {
    return logoutMutation.mutateAsync();
  }, [logoutMutation]);

  return {
    isAuthenticated,
    isLoading,
    login,
    logout,
    loginLoading: loginMutation.isPending,
    logoutLoading: logoutMutation.isPending,
  };
};

// Custom hook for rides management
export const useRides = () => {
  const queryClient = useQueryClient();

  const ridesQuery = useQuery({
    queryKey: ['rides'],
    queryFn: () => BackendService.getUserRides(),
    select: (data) => data.success ? data.rides : [],
  });

  const bookRideMutation = useMutation({
    mutationFn: (rideData) => BackendService.bookRide(rideData),
    onSuccess: () => {
      queryClient.invalidateQueries(['rides']);
    },
  });

  const cancelRideMutation = useMutation({
    mutationFn: (rideId) => BackendService.cancelRide(rideId),
    onSuccess: () => {
      queryClient.invalidateQueries(['rides']);
    },
  });

  return {
    rides: ridesQuery.data || [],
    isLoading: ridesQuery.isLoading,
    error: ridesQuery.error,
    bookRide: bookRideMutation.mutateAsync,
    cancelRide: cancelRideMutation.mutateAsync,
    bookingLoading: bookRideMutation.isPending,
    cancellingLoading: cancelRideMutation.isPending,
    refetch: ridesQuery.refetch,
  };
};

// Custom hook for wallet management
export const useWallet = () => {
  const queryClient = useQueryClient();

  const balanceQuery = useQuery({
    queryKey: ['wallet', 'balance'],
    queryFn: () => BackendService.getWalletBalance(),
    select: (data) => data.success ? data.balance : 0,
  });

  const transactionsQuery = useQuery({
    queryKey: ['wallet', 'transactions'],
    queryFn: () => BackendService.getTransactionHistory(),
    select: (data) => data.success ? data.transactions : [],
  });

  const addMoneyMutation = useMutation({
    mutationFn: ({ amount, paymentMethodId }) => 
      BackendService.addMoneyToWallet(amount, paymentMethodId),
    onSuccess: () => {
      queryClient.invalidateQueries(['wallet']);
    },
  });

  return {
    balance: balanceQuery.data || 0,
    transactions: transactionsQuery.data || [],
    isLoading: balanceQuery.isLoading || transactionsQuery.isLoading,
    addMoney: addMoneyMutation.mutateAsync,
    addingMoney: addMoneyMutation.isPending,
    refetch: () => {
      balanceQuery.refetch();
      transactionsQuery.refetch();
    },
  };
};

// Custom hook for driver functionality
export const useDriver = () => {
  const [isOnline, setIsOnline] = useState(false);
  const queryClient = useQueryClient();

  const availableRidesQuery = useQuery({
    queryKey: ['driver', 'available-rides'],
    queryFn: () => BackendService.getAvailableRides(),
    enabled: isOnline,
    refetchInterval: isOnline ? 10000 : false, // Refetch every 10 seconds when online
    select: (data) => data.success ? data.rides : [],
  });

  const acceptRideMutation = useMutation({
    mutationFn: (rideId) => BackendService.acceptRide(rideId),
    onSuccess: () => {
      queryClient.invalidateQueries(['driver']);
    },
  });

  const toggleOnlineStatus = useCallback(() => {
    setIsOnline(prev => !prev);
  }, []);

  return {
    isOnline,
    availableRides: availableRidesQuery.data || [],
    isLoading: availableRidesQuery.isLoading,
    acceptRide: acceptRideMutation.mutateAsync,
    acceptingRide: acceptRideMutation.isPending,
    toggleOnlineStatus,
    refetch: availableRidesQuery.refetch,
  };
};

// Custom hook for user profile
export const useProfile = () => {
  const queryClient = useQueryClient();

  const profileQuery = useQuery({
    queryKey: ['user', 'profile'],
    queryFn: () => BackendService.getUserProfile(),
    select: (data) => data.success ? data.profile : null,
  });

  const updateProfileMutation = useMutation({
    mutationFn: (profileData) => BackendService.updateUserProfile(profileData),
    onSuccess: () => {
      queryClient.invalidateQueries(['user', 'profile']);
    },
  });

  return {
    profile: profileQuery.data,
    isLoading: profileQuery.isLoading,
    updateProfile: updateProfileMutation.mutateAsync,
    updating: updateProfileMutation.isPending,
    refetch: profileQuery.refetch,
  };
};

// Custom hook for support tickets
export const useSupport = () => {
  const queryClient = useQueryClient();

  const createTicketMutation = useMutation({
    mutationFn: ({ subject, message, category }) => 
      BackendService.createSupportTicket(subject, message, category),
    onSuccess: () => {
      queryClient.invalidateQueries(['support']);
    },
  });

  return {
    createTicket: createTicketMutation.mutateAsync,
    creating: createTicketMutation.isPending,
  };
};

// Custom hook for real-time updates
export const useRealTimeUpdates = (rideId) => {
  const [rideStatus, setRideStatus] = useState(null);
  const [driverLocation, setDriverLocation] = useState(null);

  useEffect(() => {
    if (!rideId) return;

    // Simulate real-time updates
    const interval = setInterval(async () => {
      try {
        const result = await BackendService.getRideDetails(rideId);
        if (result.success) {
          setRideStatus(result.ride.status);
          setDriverLocation(result.ride.driverLocation);
        }
      } catch (error) {
        console.error('Error fetching ride updates:', error);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [rideId]);

  return {
    rideStatus,
    driverLocation,
  };
};

export default {
  useAuth,
  useRides,
  useWallet,
  useDriver,
  useProfile,
  useSupport,
  useRealTimeUpdates,
};