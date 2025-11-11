// import './global.css';
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Button from '../components/Button';
import ScreenHeader from '../components/ScreenHeader';

export default function RideTrackingScreen({ navigation, route }) {
  const [rideStatus, setRideStatus] = useState('searching');
  const [driverInfo, setDriverInfo] = useState(null);
  const [estimatedTime, setEstimatedTime] = useState(5);

  const rideData = route?.params || {
    pickup: '123 Main St',
    destination: 'Airport Terminal 2',
    vehicle: { name: 'Premium', price: '$28' }
  };

  useEffect(() => {
    // Simulate ride progression
    const statusProgression = [
      { status: 'searching', duration: 3000 },
      { status: 'driver_assigned', duration: 5000 },
      { status: 'driver_arriving', duration: 8000 },
      { status: 'driver_arrived', duration: 3000 },
      { status: 'in_progress', duration: 15000 },
      { status: 'completed', duration: 0 }
    ];

    let currentIndex = 0;

    const progressRide = () => {
      if (currentIndex < statusProgression.length) {
        const currentStep = statusProgression[currentIndex];
        setRideStatus(currentStep.status);

        if (currentStep.status === 'driver_assigned') {
          setDriverInfo({
            name: 'John Smith',
            rating: 4.9,
            vehicle: 'Black Tesla Model S',
            license: 'ABC-123',
            phone: '+1-555-0123'
          });
        }

        if (currentStep.duration > 0) {
          setTimeout(() => {
            currentIndex++;
            progressRide();
          }, currentStep.duration);
        }
      }
    };

    progressRide();

    // Simulate ETA countdown
    const etaInterval = setInterval(() => {
      setEstimatedTime(prev => Math.max(0, prev - 1));
    }, 60000); // Update every minute

    return () => clearInterval(etaInterval);
  }, []);

  const getStatusInfo = () => {
    switch (rideStatus) {
      case 'searching':
        return {
          title: 'Finding your driver...',
          subtitle: 'We\'re matching you with the best available driver',
          icon: 'search',
          color: 'text-blue-600'
        };
      case 'driver_assigned':
        return {
          title: 'Driver assigned!',
          subtitle: `${driverInfo?.name} is heading to pick you up`,
          icon: 'checkmark-circle',
          color: 'text-green-600'
        };
      case 'driver_arriving':
        return {
          title: 'Driver is on the way',
          subtitle: `Arriving in ${estimatedTime} minutes`,
          icon: 'car',
          color: 'text-orange-600'
        };
      case 'driver_arrived':
        return {
          title: 'Driver has arrived',
          subtitle: 'Your driver is waiting for you',
          icon: 'location',
          color: 'text-purple-600'
        };
      case 'in_progress':
        return {
          title: 'Ride in progress',
          subtitle: 'Enjoy your trip!',
          icon: 'navigate',
          color: 'text-blue-600'
        };
      case 'completed':
        return {
          title: 'Trip completed',
          subtitle: 'Thank you for riding with SWIFFT',
          icon: 'checkmark-circle',
          color: 'text-green-600'
        };
      default:
        return {
          title: 'Ride Status',
          subtitle: 'Updating...',
          icon: 'time',
          color: 'text-gray-600'
        };
    }
  };

  const handleCall = () => {
    if (driverInfo?.phone) {
      Linking.openURL(`tel:${driverInfo.phone}`);
    }
  };

  const handleMessage = () => {
    Alert.alert('Message Driver', 'This feature will be available soon!');
  };

  const handleCancelRide = () => {
    Alert.alert(
      'Cancel Ride',
      'Are you sure you want to cancel this ride?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => navigation.goBack()
        }
      ]
    );
  };

  const statusInfo = getStatusInfo();

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScreenHeader
        title="Track Ride"
        showBack={true}
        onBack={() => navigation.goBack()}
      />

      <View className="flex-1 px-6 py-4">
        {/* Status Card */}
        <View className="bg-white rounded-2xl p-6 mb-6">
          <View className="items-center mb-6">
            <View className="bg-gray-100 rounded-full p-4 mb-4">
              <Ionicons name={statusInfo.icon} size={32} color="#374151" />
            </View>
            <Text className={`text-xl font-bold ${statusInfo.color} mb-2`}>
              {statusInfo.title}
            </Text>
            <Text className="text-gray-600 text-center">
              {statusInfo.subtitle}
            </Text>
          </View>

          {/* Progress Indicator */}
          <View className="flex-row justify-between items-center mb-6">
            {['searching', 'driver_assigned', 'driver_arriving', 'in_progress', 'completed'].map((status, index) => (
              <View key={status} className="flex-1 items-center">
                <View className={`w-3 h-3 rounded-full ${
                  ['searching', 'driver_assigned', 'driver_arriving', 'driver_arrived', 'in_progress', 'completed'].indexOf(rideStatus) >= index
                    ? 'bg-green-500' 
                    : 'bg-gray-300'
                }`} />
                {index < 4 && (
                  <View className={`flex-1 h-0.5 ${
                    ['searching', 'driver_assigned', 'driver_arriving', 'driver_arrived', 'in_progress', 'completed'].indexOf(rideStatus) > index
                      ? 'bg-green-500' 
                      : 'bg-gray-300'
                  }`} />
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Trip Details */}
        <View className="bg-white rounded-2xl p-5 mb-6">
          <Text className="text-lg font-semibold mb-4">Trip Details</Text>
          
          <View className="flex-row items-center mb-3">
            <View className="w-3 h-3 bg-green-500 rounded-full mr-3" />
            <Text className="flex-1 text-gray-900">{rideData.pickup}</Text>
          </View>
          
          <View className="flex-row items-center mb-4">
            <View className="w-3 h-3 bg-red-500 rounded-full mr-3" />
            <Text className="flex-1 text-gray-900">{rideData.destination}</Text>
          </View>
          
          <View className="flex-row justify-between">
            <Text className="text-gray-600">Vehicle: {rideData.vehicle?.name}</Text>
            <Text className="font-bold">{rideData.vehicle?.price}</Text>
          </View>
        </View>

        {/* Driver Info */}
        {driverInfo && (
          <View className="bg-white rounded-2xl p-5 mb-6">
            <Text className="text-lg font-semibold mb-4">Your Driver</Text>
            
            <View className="flex-row items-center justify-between mb-4">
              <View className="flex-row items-center flex-1">
                <View className="bg-gray-200 rounded-full w-12 h-12 items-center justify-center mr-4">
                  <Ionicons name="person" size={24} color="#374151" />
                </View>
                <View className="flex-1">
                  <Text className="font-semibold text-gray-900">{driverInfo.name}</Text>
                  <View className="flex-row items-center">
                    <Ionicons name="star" size={16} color="#F59E0B" />
                    <Text className="text-gray-600 ml-1">{driverInfo.rating}</Text>
                  </View>
                </View>
              </View>
              
              <View className="flex-row space-x-3">
                <TouchableOpacity
                  onPress={handleCall}
                  className="bg-green-100 rounded-full p-3"
                >
                  <Ionicons name="call" size={20} color="#10B981" />
                </TouchableOpacity>
                
                <TouchableOpacity
                  onPress={handleMessage}
                  className="bg-blue-100 rounded-full p-3"
                >
                  <Ionicons name="chatbubble" size={20} color="#3B82F6" />
                </TouchableOpacity>
              </View>
            </View>
            
            <View className="border-t border-gray-100 pt-4">
              <Text className="text-gray-600 mb-1">Vehicle: {driverInfo.vehicle}</Text>
              <Text className="text-gray-600">License: {driverInfo.license}</Text>
            </View>
          </View>
        )}

        {/* Action Buttons */}
        <View className="space-y-3">
          {rideStatus === 'completed' ? (
            <>
              <Button
                title="Rate Your Trip"
                onPress={() => navigation.navigate('MyBookings')}
                size="large"
              />
              <Button
                title="Book Another Ride"
                variant="secondary"
                onPress={() => navigation.navigate('BookRide')}
                size="large"
              />
            </>
          ) : (
            <>
              {rideStatus !== 'searching' && (
                <Button
                  title="Share Trip Status"
                  variant="secondary"
                  onPress={() => Alert.alert('Share', 'Trip sharing feature coming soon!')}
                  size="large"
                />
              )}
              
              {['searching', 'driver_assigned', 'driver_arriving'].includes(rideStatus) && (
                <Button
                  title="Cancel Ride"
                  variant="danger"
                  onPress={handleCancelRide}
                  size="large"
                />
              )}
            </>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}