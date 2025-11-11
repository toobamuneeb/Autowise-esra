// import './global.css';
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Button from '../components/Button';

export default function ProfileScreen({ navigation }) {
  const [notifications, setNotifications] = useState(true);
  const [locationSharing, setLocationSharing] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const userInfo = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    memberSince: 'January 2023',
    rating: 4.8,
    totalRides: 156
  };

  const menuSections = [
    {
      title: 'Account',
      items: [
        {
          icon: 'person-outline',
          title: 'Edit Profile',
          subtitle: 'Update your personal information',
          onPress: () => Alert.alert('Edit Profile', 'Profile editing feature coming soon!')
        },
        {
          icon: 'card-outline',
          title: 'Payment Methods',
          subtitle: 'Manage cards and payment options',
          onPress: () => navigation.navigate('Wallet')
        },
        {
          icon: 'location-outline',
          title: 'Saved Places',
          subtitle: 'Home, work, and favorite locations',
          onPress: () => Alert.alert('Saved Places', 'Saved places feature coming soon!')
        }
      ]
    },
    {
      title: 'Preferences',
      items: [
        {
          icon: 'notifications-outline',
          title: 'Push Notifications',
          subtitle: 'Ride updates and promotions',
          onPress: () => setNotifications(!notifications),
          hasSwitch: true,
          switchValue: notifications
        },
        {
          icon: 'location-outline',
          title: 'Location Sharing',
          subtitle: 'Share location for better service',
          onPress: () => setLocationSharing(!locationSharing),
          hasSwitch: true,
          switchValue: locationSharing
        },
        {
          icon: 'moon-outline',
          title: 'Dark Mode',
          subtitle: 'Switch to dark theme',
          onPress: () => setDarkMode(!darkMode),
          hasSwitch: true,
          switchValue: darkMode
        }
      ]
    },
    {
      title: 'Support & Legal',
      items: [
        {
          icon: 'help-circle-outline',
          title: 'Help Center',
          subtitle: 'Get help and support',
          onPress: () => navigation.navigate('Support')
        },
        {
          icon: 'document-text-outline',
          title: 'Terms of Service',
          subtitle: 'Read our terms and conditions',
          onPress: () => Alert.alert('Terms of Service', 'Terms of service feature coming soon!')
        },
        {
          icon: 'shield-checkmark-outline',
          title: 'Privacy Policy',
          subtitle: 'How we protect your data',
          onPress: () => Alert.alert('Privacy Policy', 'Privacy policy feature coming soon!')
        },
        {
          icon: 'star-outline',
          title: 'Rate the App',
          subtitle: 'Share your feedback',
          onPress: () => Alert.alert('Rate App', 'Thank you for your feedback!')
        }
      ]
    }
  ];

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('authToken');
              await AsyncStorage.removeItem('userEmail');
              // In a real app, you'd navigate to login screen
              Alert.alert('Signed Out', 'You have been signed out successfully.');
            } catch (error) {
              Alert.alert('Error', 'Failed to sign out. Please try again.');
            }
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="bg-white px-6 py-4 border-b border-gray-100">
        <Text className="text-2xl font-bold text-gray-900">Profile</Text>
      </View>

      <ScrollView className="flex-1">
        {/* Profile Header */}
        <View className="bg-white mx-6 mt-6 rounded-2xl p-6 mb-6">
          <View className="items-center mb-6">
            <View className="bg-gray-200 rounded-full w-20 h-20 items-center justify-center mb-4">
              <Ionicons name="person" size={40} color="#374151" />
            </View>
            <Text className="text-xl font-bold text-gray-900 mb-1">{userInfo.name}</Text>
            <Text className="text-gray-600 mb-4">{userInfo.email}</Text>
            
            <View className="flex-row items-center">
              <Ionicons name="star" size={16} color="#F59E0B" />
              <Text className="text-gray-700 ml-1 font-medium">{userInfo.rating}</Text>
              <Text className="text-gray-500 mx-2">•</Text>
              <Text className="text-gray-700">{userInfo.totalRides} rides</Text>
            </View>
          </View>

          <View className="flex-row justify-around border-t border-gray-100 pt-4">
            <View className="items-center">
              <Text className="text-lg font-bold text-gray-900">{userInfo.totalRides}</Text>
              <Text className="text-gray-500 text-sm">Total Rides</Text>
            </View>
            <View className="items-center">
              <Text className="text-lg font-bold text-gray-900">{userInfo.rating}</Text>
              <Text className="text-gray-500 text-sm">Rating</Text>
            </View>
            <View className="items-center">
              <Text className="text-lg font-bold text-gray-900">2+</Text>
              <Text className="text-gray-500 text-sm">Years</Text>
            </View>
          </View>
        </View>

        {/* Menu Sections */}
        {menuSections.map((section, sectionIndex) => (
          <View key={sectionIndex} className="bg-white mx-6 rounded-2xl p-5 mb-6">
            <Text className="text-lg font-semibold mb-4 text-gray-900">{section.title}</Text>
            
            {section.items.map((item, itemIndex) => (
              <TouchableOpacity
                key={itemIndex}
                onPress={item.onPress}
                className="flex-row items-center justify-between py-4 border-b border-gray-100 last:border-b-0"
              >
                <View className="flex-row items-center flex-1">
                  <Ionicons name={item.icon} size={24} color="#374151" />
                  <View className="ml-3 flex-1">
                    <Text className="font-medium text-gray-900">{item.title}</Text>
                    <Text className="text-gray-600 text-sm">{item.subtitle}</Text>
                  </View>
                </View>
                
                {item.hasSwitch ? (
                  <Switch
                    value={item.switchValue}
                    onValueChange={item.onPress}
                    trackColor={{ false: '#D1D5DB', true: '#10B981' }}
                    thumbColor="#ffffff"
                  />
                ) : (
                  <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        ))}

        {/* Logout Button */}
        <View className="mx-6 mb-8">
          <Button
            title="Sign Out"
            variant="danger"
            onPress={handleLogout}
            size="large"
          />
        </View>

        {/* App Version */}
        <View className="items-center pb-6">
          <Text className="text-gray-500 text-sm">SWIFFT v1.0.0</Text>
          <Text className="text-gray-400 text-xs mt-1">Made with ❤️ for better mobility</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}