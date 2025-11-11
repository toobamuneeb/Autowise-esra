// import './global.css';
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Button from '../components/Button';

export default function MyBookingsScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [refreshing, setRefreshing] = useState(false);

  const upcomingRides = [
    {
      id: '1',
      pickup: '123 Main St, Downtown',
      destination: 'Airport Terminal 2',
      date: '2024-11-04',
      time: '09:30 AM',
      vehicle: 'Premium Sedan',
      driver: 'John Smith',
      status: 'confirmed',
      price: '$28'
    },
    {
      id: '2',
      pickup: 'Home',
      destination: 'Office Building',
      date: '2024-11-05',
      time: '08:00 AM',
      vehicle: 'Economy',
      driver: 'Pending',
      status: 'pending',
      price: '$15'
    }
  ];

  const pastRides = [
    {
      id: '3',
      pickup: 'Mall Plaza',
      destination: 'Home',
      date: '2024-11-02',
      time: '06:45 PM',
      vehicle: 'Comfort',
      driver: 'Sarah Johnson',
      status: 'completed',
      price: '$22',
      rating: 5
    },
    {
      id: '4',
      pickup: 'Restaurant District',
      destination: 'Hotel Downtown',
      date: '2024-11-01',
      time: '11:30 PM',
      vehicle: 'Premium',
      driver: 'Mike Wilson',
      status: 'completed',
      price: '$35',
      rating: 4
    }
  ];

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'text-green-600 bg-green-50';
      case 'pending': return 'text-yellow-600 bg-yellow-50';
      case 'completed': return 'text-blue-600 bg-blue-50';
      case 'cancelled': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const renderRideCard = (ride, isPast = false) => (
    <View key={ride.id} className="bg-white rounded-2xl p-5 mb-4 border border-gray-100">
      <View className="flex-row justify-between items-start mb-3">
        <View className="flex-1">
          <Text className="font-semibold text-gray-900 mb-1">{ride.pickup}</Text>
          <View className="flex-row items-center mb-2">
            <Ionicons name="arrow-down" size={16} color="#9CA3AF" />
            <Text className="text-gray-600 ml-2">{ride.destination}</Text>
          </View>
        </View>
        <View className={`px-3 py-1 rounded-full ${getStatusColor(ride.status)}`}>
          <Text className={`text-xs font-medium ${getStatusColor(ride.status).split(' ')[0]}`}>
            {ride.status.charAt(0).toUpperCase() + ride.status.slice(1)}
          </Text>
        </View>
      </View>

      <View className="flex-row justify-between items-center mb-3">
        <View className="flex-row items-center">
          <Ionicons name="calendar" size={16} color="#6B7280" />
          <Text className="text-gray-600 ml-2">{ride.date} at {ride.time}</Text>
        </View>
        <Text className="font-bold text-gray-900">{ride.price}</Text>
      </View>

      <View className="flex-row justify-between items-center mb-4">
        <View className="flex-row items-center">
          <Ionicons name="car" size={16} color="#6B7280" />
          <Text className="text-gray-600 ml-2">{ride.vehicle}</Text>
        </View>
        <View className="flex-row items-center">
          <Ionicons name="person" size={16} color="#6B7280" />
          <Text className="text-gray-600 ml-2">{ride.driver}</Text>
        </View>
      </View>

      {isPast && ride.rating && (
        <View className="flex-row items-center mb-4">
          <Text className="text-gray-600 mr-2">Your rating:</Text>
          {[...Array(5)].map((_, i) => (
            <Ionicons
              key={i}
              name={i < ride.rating ? "star" : "star-outline"}
              size={16}
              color={i < ride.rating ? "#F59E0B" : "#D1D5DB"}
            />
          ))}
        </View>
      )}

      <View className="flex-row space-x-3">
        {!isPast ? (
          <>
            {ride.status === 'confirmed' && (
              <Button
                title="Track Ride"
                onPress={() => navigation.navigate('RideTracking', { ride })}
                className="flex-1"
                size="small"
              />
            )}
            <Button
              title={ride.status === 'pending' ? 'Cancel' : 'Modify'}
              variant="secondary"
              className="flex-1"
              size="small"
              onPress={() => {/* Handle cancel/modify */}}
            />
          </>
        ) : (
          <>
            <Button
              title="Book Again"
              className="flex-1"
              size="small"
              onPress={() => navigation.navigate('BookRide')}
            />
            <Button
              title="Receipt"
              variant="secondary"
              className="flex-1"
              size="small"
              onPress={() => {/* Show receipt */}}
            />
          </>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="bg-white px-6 py-4 border-b border-gray-100">
        <Text className="text-2xl font-bold text-gray-900 mb-4">My Rides</Text>
        
        <View className="flex-row bg-gray-100 rounded-xl p-1">
          <TouchableOpacity
            onPress={() => setActiveTab('upcoming')}
            className={`flex-1 py-2 px-4 rounded-lg ${
              activeTab === 'upcoming' ? 'bg-white shadow-sm' : ''
            }`}
          >
            <Text className={`text-center font-medium ${
              activeTab === 'upcoming' ? 'text-gray-900' : 'text-gray-600'
            }`}>
              Upcoming
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={() => setActiveTab('past')}
            className={`flex-1 py-2 px-4 rounded-lg ${
              activeTab === 'past' ? 'bg-white shadow-sm' : ''
            }`}
          >
            <Text className={`text-center font-medium ${
              activeTab === 'past' ? 'text-gray-900' : 'text-gray-600'
            }`}>
              Past Rides
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        className="flex-1 px-6 py-4"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {activeTab === 'upcoming' ? (
          upcomingRides.length > 0 ? (
            upcomingRides.map(ride => renderRideCard(ride, false))
          ) : (
            <View className="flex-1 justify-center items-center py-20">
              <Ionicons name="car-outline" size={64} color="#D1D5DB" />
              <Text className="text-gray-500 text-lg mt-4 mb-2">No upcoming rides</Text>
              <Text className="text-gray-400 text-center mb-6">
                Book your next ride to get started
              </Text>
              <Button
                title="Book a Ride"
                onPress={() => navigation.navigate('BookRide')}
              />
            </View>
          )
        ) : (
          pastRides.length > 0 ? (
            pastRides.map(ride => renderRideCard(ride, true))
          ) : (
            <View className="flex-1 justify-center items-center py-20">
              <Ionicons name="time-outline" size={64} color="#D1D5DB" />
              <Text className="text-gray-500 text-lg mt-4">No ride history</Text>
              <Text className="text-gray-400 text-center">
                Your completed rides will appear here
              </Text>
            </View>
          )
        )}
      </ScrollView>
    </SafeAreaView>
  );
}