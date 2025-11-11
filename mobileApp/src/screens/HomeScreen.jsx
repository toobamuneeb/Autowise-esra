// import './global.css';
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Button from '../components/Button';

export default function HomeScreen({ navigation }) {
  const [userEmail, setUserEmail] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({
    totalRides: 24,
    savedMoney: 340,
    carbonSaved: 12.5
  });

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const email = await AsyncStorage.getItem('userEmail');
      setUserEmail(email || 'User');
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate data refresh
    await new Promise(resolve => setTimeout(resolve, 1000));
    setStats({
      totalRides: stats.totalRides + Math.floor(Math.random() * 3),
      savedMoney: stats.savedMoney + Math.floor(Math.random() * 50),
      carbonSaved: stats.carbonSaved + Math.random() * 2
    });
    setRefreshing(false);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const quickActions = [
    {
      title: 'Book a Ride',
      subtitle: 'Chauffeur or self-drive options',
      icon: 'car',
      color: 'bg-blue-50 border-blue-200',
      iconColor: '#3B82F6',
      onPress: () => navigation.navigate('BookRide')
    },
    {
      title: 'My Bookings',
      subtitle: 'View and manage trips',
      icon: 'list',
      color: 'bg-green-50 border-green-200',
      iconColor: '#10B981',
      onPress: () => navigation.navigate('MyBookings')
    },
    {
      title: 'Driver Mode',
      subtitle: 'Switch to driver dashboard',
      icon: 'person',
      color: 'bg-purple-50 border-purple-200',
      iconColor: '#8B5CF6',
      onPress: () => navigation.navigate('DriverDashboard')
    },
    {
      title: 'Support',
      subtitle: '24/7 customer service',
      icon: 'headset',
      color: 'bg-orange-50 border-orange-200',
      iconColor: '#F59E0B',
      onPress: () => navigation.navigate('Support')
    }
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView 
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View className="bg-white px-6 py-6 mb-4">
          <Text className="text-3xl font-bold text-gray-900">
            {getGreeting()} 👋
          </Text>
          <Text className="text-gray-500 mt-1">
            {userEmail.split('@')[0]}, where are we going today?
          </Text>
        </View>

        {/* Stats Cards */}
        <View className="px-6 mb-6">
          <Text className="text-lg font-semibold mb-4 text-gray-900">Your Impact</Text>
          <View className="flex-row justify-between">
            <View className="bg-white rounded-2xl p-4 flex-1 mr-2 items-center">
              <Text className="text-2xl font-bold text-blue-600">{stats.totalRides}</Text>
              <Text className="text-gray-500 text-sm text-center">Total Rides</Text>
            </View>
            <View className="bg-white rounded-2xl p-4 flex-1 mx-1 items-center">
              <Text className="text-2xl font-bold text-green-600">${stats.savedMoney}</Text>
              <Text className="text-gray-500 text-sm text-center">Money Saved</Text>
            </View>
            <View className="bg-white rounded-2xl p-4 flex-1 ml-2 items-center">
              <Text className="text-2xl font-bold text-purple-600">{stats.carbonSaved.toFixed(1)}kg</Text>
              <Text className="text-gray-500 text-sm text-center">CO₂ Saved</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View className="px-6">
          <Text className="text-lg font-semibold mb-4 text-gray-900">Quick Actions</Text>
          {quickActions.map((action, index) => (
            <TouchableOpacity
              key={index}
              onPress={action.onPress}
              className={`${action.color} rounded-2xl p-5 mb-4 border`}
              activeOpacity={0.8}
            >
              <View className="flex-row items-center">
                <View className="bg-white rounded-full p-3 mr-4">
                  <Ionicons name={action.icon} size={24} color={action.iconColor} />
                </View>
                <View className="flex-1">
                  <Text className="font-semibold text-gray-900 text-base mb-1">
                    {action.title}
                  </Text>
                  <Text className="text-gray-600 text-sm">
                    {action.subtitle}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Emergency Contact */}
        <View className="px-6 pb-6">
          <View className="bg-red-50 border border-red-200 rounded-2xl p-5">
            <View className="flex-row items-center mb-3">
              <Ionicons name="alert-circle" size={24} color="#EF4444" />
              <Text className="font-semibold text-red-800 ml-2">Emergency</Text>
            </View>
            <Text className="text-red-700 mb-3">
              Need immediate assistance? Contact our emergency line.
            </Text>
            <Button 
              title="Call Emergency: 911" 
              variant="danger"
              onPress={() => {/* Handle emergency call */}}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}