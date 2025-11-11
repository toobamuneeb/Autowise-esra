// import './global.css';
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Button from '../components/Button';
import ScreenHeader from '../components/ScreenHeader';

export default function DriverDashboardScreen({ navigation }) {
  const [isOnline, setIsOnline] = useState(false);
  const [currentRide, setCurrentRide] = useState(null);

  const todayStats = {
    earnings: 156.50,
    trips: 8,
    hours: 6.5,
    rating: 4.8
  };

  const pendingRides = [
    {
      id: '1',
      pickup: '123 Main St',
      destination: 'Airport Terminal 2',
      distance: '12.5 miles',
      estimatedEarnings: '$28',
      passengerRating: 4.9,
      estimatedTime: '35 min'
    },
    {
      id: '2',
      pickup: 'Downtown Mall',
      destination: 'University Campus',
      distance: '8.2 miles',
      estimatedEarnings: '$18',
      passengerRating: 4.7,
      estimatedTime: '22 min'
    }
  ];

  const handleToggleOnline = () => {
    setIsOnline(!isOnline);
    if (!isOnline) {
      Alert.alert('You\'re Online!', 'You\'ll start receiving ride requests.');
    } else {
      Alert.alert('You\'re Offline', 'You won\'t receive new ride requests.');
    }
  };

  const handleAcceptRide = (ride) => {
    setCurrentRide(ride);
    Alert.alert(
      'Ride Accepted!',
      `Navigate to pickup location: ${ride.pickup}`,
      [
        {
          text: 'Start Navigation',
          onPress: () => {
            // In a real app, this would open maps
            Alert.alert('Navigation', 'Opening navigation to pickup location...');
          }
        }
      ]
    );
  };

  const handleDeclineRide = (rideId) => {
    Alert.alert('Ride Declined', 'Looking for other available drivers...');
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScreenHeader
        title="Driver Dashboard"
        showBack={true}
        onBack={() => navigation.goBack()}
      />

      <ScrollView className="flex-1 px-6 py-4">
        {/* Online Status */}
        <View className="bg-white rounded-2xl p-5 mb-6">
          <View className="flex-row items-center justify-between mb-4">
            <View>
              <Text className="text-lg font-semibold">Driver Status</Text>
              <Text className={`text-sm ${isOnline ? 'text-green-600' : 'text-gray-500'}`}>
                {isOnline ? 'Online - Accepting rides' : 'Offline'}
              </Text>
            </View>
            <Switch
              value={isOnline}
              onValueChange={handleToggleOnline}
              trackColor={{ false: '#D1D5DB', true: '#10B981' }}
              thumbColor={isOnline ? '#ffffff' : '#ffffff'}
            />
          </View>

          {isOnline && (
            <View className="bg-green-50 border border-green-200 rounded-xl p-4">
              <View className="flex-row items-center">
                <Ionicons name="checkmark-circle" size={20} color="#10B981" />
                <Text className="text-green-800 ml-2 font-medium">
                  Ready to receive ride requests
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* Today's Stats */}
        <View className="bg-white rounded-2xl p-5 mb-6">
          <Text className="text-lg font-semibold mb-4">Today's Performance</Text>
          
          <View className="flex-row justify-between">
            <View className="items-center flex-1">
              <Text className="text-2xl font-bold text-green-600">${todayStats.earnings}</Text>
              <Text className="text-gray-500 text-sm">Earnings</Text>
            </View>
            <View className="items-center flex-1">
              <Text className="text-2xl font-bold text-blue-600">{todayStats.trips}</Text>
              <Text className="text-gray-500 text-sm">Trips</Text>
            </View>
            <View className="items-center flex-1">
              <Text className="text-2xl font-bold text-purple-600">{todayStats.hours}h</Text>
              <Text className="text-gray-500 text-sm">Online</Text>
            </View>
            <View className="items-center flex-1">
              <Text className="text-2xl font-bold text-orange-600">{todayStats.rating}</Text>
              <Text className="text-gray-500 text-sm">Rating</Text>
            </View>
          </View>
        </View>

        {/* Current Ride */}
        {currentRide && (
          <View className="bg-blue-50 border border-blue-200 rounded-2xl p-5 mb-6">
            <Text className="text-lg font-semibold text-blue-900 mb-4">Current Ride</Text>
            
            <View className="mb-4">
              <View className="flex-row items-center mb-2">
                <View className="w-3 h-3 bg-green-500 rounded-full mr-3" />
                <Text className="text-blue-900">{currentRide.pickup}</Text>
              </View>
              <View className="flex-row items-center">
                <View className="w-3 h-3 bg-red-500 rounded-full mr-3" />
                <Text className="text-blue-900">{currentRide.destination}</Text>
              </View>
            </View>

            <View className="flex-row justify-between mb-4">
              <Text className="text-blue-700">Distance: {currentRide.distance}</Text>
              <Text className="text-blue-700 font-bold">{currentRide.estimatedEarnings}</Text>
            </View>

            <View className="flex-row space-x-3">
              <Button
                title="Navigate"
                className="flex-1"
                size="small"
                onPress={() => Alert.alert('Navigation', 'Opening maps...')}
              />
              <Button
                title="Contact Passenger"
                variant="secondary"
                className="flex-1"
                size="small"
                onPress={() => Alert.alert('Contact', 'Calling passenger...')}
              />
            </View>
          </View>
        )}

        {/* Available Rides */}
        {isOnline && !currentRide && (
          <View className="bg-white rounded-2xl p-5 mb-6">
            <Text className="text-lg font-semibold mb-4">Available Rides</Text>
            
            {pendingRides.length > 0 ? (
              pendingRides.map((ride) => (
                <View key={ride.id} className="border border-gray-200 rounded-xl p-4 mb-4">
                  <View className="flex-row justify-between items-start mb-3">
                    <View className="flex-1">
                      <View className="flex-row items-center mb-2">
                        <View className="w-3 h-3 bg-green-500 rounded-full mr-3" />
                        <Text className="font-medium text-gray-900">{ride.pickup}</Text>
                      </View>
                      <View className="flex-row items-center mb-2">
                        <View className="w-3 h-3 bg-red-500 rounded-full mr-3" />
                        <Text className="text-gray-700">{ride.destination}</Text>
                      </View>
                    </View>
                    <Text className="font-bold text-green-600 text-lg">{ride.estimatedEarnings}</Text>
                  </View>

                  <View className="flex-row justify-between items-center mb-4">
                    <Text className="text-gray-600">{ride.distance} • {ride.estimatedTime}</Text>
                    <View className="flex-row items-center">
                      <Ionicons name="star" size={16} color="#F59E0B" />
                      <Text className="text-gray-600 ml-1">{ride.passengerRating}</Text>
                    </View>
                  </View>

                  <View className="flex-row space-x-3">
                    <Button
                      title="Accept"
                      onPress={() => handleAcceptRide(ride)}
                      className="flex-1"
                      size="small"
                    />
                    <Button
                      title="Decline"
                      variant="secondary"
                      onPress={() => handleDeclineRide(ride.id)}
                      className="flex-1"
                      size="small"
                    />
                  </View>
                </View>
              ))
            ) : (
              <View className="items-center py-8">
                <Ionicons name="car-outline" size={48} color="#D1D5DB" />
                <Text className="text-gray-500 mt-4">No rides available</Text>
                <Text className="text-gray-400 text-center">
                  Stay online to receive ride requests
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Quick Actions */}
        <View className="bg-white rounded-2xl p-5 mb-6">
          <Text className="text-lg font-semibold mb-4">Quick Actions</Text>
          
          <View className="space-y-3">
            <TouchableOpacity className="flex-row items-center justify-between py-3">
              <View className="flex-row items-center">
                <Ionicons name="document-text" size={24} color="#374151" />
                <Text className="ml-3 font-medium">Driver Documents</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center justify-between py-3">
              <View className="flex-row items-center">
                <Ionicons name="analytics" size={24} color="#374151" />
                <Text className="ml-3 font-medium">Earnings Report</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center justify-between py-3">
              <View className="flex-row items-center">
                <Ionicons name="car" size={24} color="#374151" />
                <Text className="ml-3 font-medium">Vehicle Info</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center justify-between py-3">
              <View className="flex-row items-center">
                <Ionicons name="help-circle" size={24} color="#374151" />
                <Text className="ml-3 font-medium">Driver Support</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}