// import './global.css';
import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Button from '../components/Button';
import ScreenHeader from '../components/ScreenHeader';

export default function BookRideScreen({ navigation }) {
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [rideType, setRideType] = useState('now');
  const [scheduledTime, setScheduledTime] = useState('');

  const vehicleTypes = [
    {
      id: 'economy',
      name: 'Economy',
      description: 'Affordable rides',
      price: '$12-15',
      eta: '3-5 min',
      icon: 'car',
      passengers: 4
    },
    {
      id: 'comfort',
      name: 'Comfort',
      description: 'More space & comfort',
      price: '$18-22',
      eta: '4-6 min',
      icon: 'car-sport',
      passengers: 4
    },
    {
      id: 'premium',
      name: 'Premium',
      description: 'Luxury vehicles',
      price: '$25-30',
      eta: '5-8 min',
      icon: 'diamond',
      passengers: 4
    },
    {
      id: 'suv',
      name: 'SUV',
      description: 'Extra space for groups',
      price: '$22-28',
      eta: '6-10 min',
      icon: 'bus',
      passengers: 6
    }
  ];

  const handleBookRide = () => {
    if (!pickup || !destination) {
      Alert.alert('Error', 'Please enter pickup and destination locations');
      return;
    }

    if (!selectedVehicle) {
      Alert.alert('Error', 'Please select a vehicle type');
      return;
    }

    Alert.alert(
      'Ride Booked!',
      `Your ${selectedVehicle.name} ride has been booked. Looking for nearby drivers...`,
      [
        {
          text: 'Track Ride',
          onPress: () => navigation.navigate('RideTracking', { 
            pickup, 
            destination, 
            vehicle: selectedVehicle 
          })
        }
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScreenHeader 
        title="Book a Ride" 
        showBack={true}
        onBack={() => navigation.goBack()}
      />
      
      <ScrollView className="flex-1 px-6 py-4">
        {/* Location Inputs */}
        <View className="bg-white rounded-2xl p-5 mb-6">
          <Text className="text-lg font-semibold mb-4">Where to?</Text>
          
          <View className="flex-row items-center mb-4">
            <View className="w-3 h-3 bg-green-500 rounded-full mr-3" />
            <TextInput
              className="flex-1 border border-gray-300 rounded-xl px-4 py-3"
              placeholder="Pickup location"
              value={pickup}
              onChangeText={setPickup}
            />
          </View>
          
          <View className="flex-row items-center">
            <View className="w-3 h-3 bg-red-500 rounded-full mr-3" />
            <TextInput
              className="flex-1 border border-gray-300 rounded-xl px-4 py-3"
              placeholder="Destination"
              value={destination}
              onChangeText={setDestination}
            />
          </View>
        </View>

        {/* Ride Type Selection */}
        <View className="bg-white rounded-2xl p-5 mb-6">
          <Text className="text-lg font-semibold mb-4">When do you need this ride?</Text>
          
          <View className="flex-row mb-4">
            <TouchableOpacity
              onPress={() => setRideType('now')}
              className={`flex-1 py-3 px-4 rounded-xl mr-2 ${
                rideType === 'now' ? 'bg-black' : 'bg-gray-100'
              }`}
            >
              <Text className={`text-center font-medium ${
                rideType === 'now' ? 'text-white' : 'text-gray-700'
              }`}>
                Now
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              onPress={() => setRideType('schedule')}
              className={`flex-1 py-3 px-4 rounded-xl ml-2 ${
                rideType === 'schedule' ? 'bg-black' : 'bg-gray-100'
              }`}
            >
              <Text className={`text-center font-medium ${
                rideType === 'schedule' ? 'text-white' : 'text-gray-700'
              }`}>
                Schedule
              </Text>
            </TouchableOpacity>
          </View>
          
          {rideType === 'schedule' && (
            <TextInput
              className="border border-gray-300 rounded-xl px-4 py-3"
              placeholder="Select date and time"
              value={scheduledTime}
              onChangeText={setScheduledTime}
            />
          )}
        </View>

        {/* Vehicle Selection */}
        <View className="bg-white rounded-2xl p-5 mb-6">
          <Text className="text-lg font-semibold mb-4">Choose your ride</Text>
          
          {vehicleTypes.map((vehicle) => (
            <TouchableOpacity
              key={vehicle.id}
              onPress={() => setSelectedVehicle(vehicle)}
              className={`border rounded-xl p-4 mb-3 ${
                selectedVehicle?.id === vehicle.id 
                  ? 'border-black bg-gray-50' 
                  : 'border-gray-200'
              }`}
            >
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center flex-1">
                  <View className="bg-gray-100 rounded-full p-3 mr-4">
                    <Ionicons name={vehicle.icon} size={24} color="#374151" />
                  </View>
                  
                  <View className="flex-1">
                    <Text className="font-semibold text-gray-900">{vehicle.name}</Text>
                    <Text className="text-gray-600 text-sm">{vehicle.description}</Text>
                    <Text className="text-gray-500 text-xs">
                      {vehicle.passengers} passengers • {vehicle.eta}
                    </Text>
                  </View>
                </View>
                
                <Text className="font-bold text-gray-900">{vehicle.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Payment Method */}
        <View className="bg-white rounded-2xl p-5 mb-6">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Ionicons name="card" size={24} color="#374151" />
              <Text className="ml-3 font-medium">Payment Method</Text>
            </View>
            <View className="flex-row items-center">
              <Text className="text-gray-600 mr-2">•••• 4242</Text>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </View>
          </View>
        </View>

        <Button 
          title="Book Ride"
          onPress={handleBookRide}
          size="large"
          className="mb-6"
        />
      </ScrollView>
    </SafeAreaView>
  );
}