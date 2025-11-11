// import './global.css';
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Linking, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Button from '../components/Button';
import ScreenHeader from '../components/ScreenHeader';

export default function SupportScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [message, setMessage] = useState('');

  const supportCategories = [
    {
      id: 'ride_issues',
      title: 'Ride Issues',
      description: 'Problems with your current or past rides',
      icon: 'car',
      color: 'bg-blue-50 border-blue-200 text-blue-600'
    },
    {
      id: 'payment',
      title: 'Payment & Billing',
      description: 'Questions about charges, refunds, or payment methods',
      icon: 'card',
      color: 'bg-green-50 border-green-200 text-green-600'
    },
    {
      id: 'account',
      title: 'Account Settings',
      description: 'Profile, preferences, and account management',
      icon: 'person',
      color: 'bg-purple-50 border-purple-200 text-purple-600'
    },
    {
      id: 'safety',
      title: 'Safety & Security',
      description: 'Report safety concerns or security issues',
      icon: 'shield-checkmark',
      color: 'bg-red-50 border-red-200 text-red-600'
    },
    {
      id: 'technical',
      title: 'Technical Issues',
      description: 'App problems, bugs, or technical difficulties',
      icon: 'construct',
      color: 'bg-orange-50 border-orange-200 text-orange-600'
    },
    {
      id: 'other',
      title: 'Other',
      description: 'General questions or feedback',
      icon: 'help-circle',
      color: 'bg-gray-50 border-gray-200 text-gray-600'
    }
  ];

  const quickActions = [
    {
      title: 'Call Support',
      subtitle: '24/7 phone support',
      icon: 'call',
      action: () => Linking.openURL('tel:+1-800-SWIFFT'),
      color: 'text-green-600'
    },
    {
      title: 'Emergency Line',
      subtitle: 'For urgent safety issues',
      icon: 'alert-circle',
      action: () => Linking.openURL('tel:911'),
      color: 'text-red-600'
    },
    {
      title: 'Live Chat',
      subtitle: 'Chat with our support team',
      icon: 'chatbubble-ellipses',
      action: () => Alert.alert('Live Chat', 'Connecting you to our support team...'),
      color: 'text-blue-600'
    }
  ];

  const faqItems = [
    {
      question: 'How do I cancel a ride?',
      answer: 'You can cancel a ride from the ride tracking screen before the driver arrives. Cancellation fees may apply.'
    },
    {
      question: 'How are ride prices calculated?',
      answer: 'Prices are based on distance, time, demand, and vehicle type. You\'ll see the estimated fare before booking.'
    },
    {
      question: 'What if I left something in the vehicle?',
      answer: 'Contact support immediately with your trip details. We\'ll help you connect with your driver to retrieve lost items.'
    },
    {
      question: 'How do I update my payment method?',
      answer: 'Go to your Wallet, tap on Payment Methods, and add or update your preferred payment option.'
    }
  ];

  const handleSubmitMessage = () => {
    if (!selectedCategory) {
      Alert.alert('Error', 'Please select a support category');
      return;
    }
    
    if (!message.trim()) {
      Alert.alert('Error', 'Please describe your issue');
      return;
    }

    Alert.alert(
      'Message Sent!',
      'Thank you for contacting us. Our support team will respond within 24 hours.',
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScreenHeader
        title="Support Center"
        showBack={true}
        onBack={() => navigation.goBack()}
      />

      <ScrollView className="flex-1 px-6 py-4">
        {/* Emergency Contact */}
        <View className="bg-red-50 border border-red-200 rounded-2xl p-5 mb-6">
          <View className="flex-row items-center mb-3">
            <Ionicons name="alert-circle" size={24} color="#EF4444" />
            <Text className="font-bold text-red-800 ml-2">Emergency?</Text>
          </View>
          <Text className="text-red-700 mb-4">
            If you're in immediate danger or need emergency assistance, call 911 or your local emergency services.
          </Text>
          <Button
            title="Call 911"
            variant="danger"
            onPress={() => Linking.openURL('tel:911')}
            size="small"
          />
        </View>

        {/* Quick Actions */}
        <View className="bg-white rounded-2xl p-5 mb-6">
          <Text className="text-lg font-semibold mb-4">Quick Help</Text>
          
          {quickActions.map((action, index) => (
            <TouchableOpacity
              key={index}
              onPress={action.action}
              className="flex-row items-center justify-between py-4 border-b border-gray-100 last:border-b-0"
            >
              <View className="flex-row items-center flex-1">
                <Ionicons name={action.icon} size={24} color={action.color.split('-')[1]} />
                <View className="ml-3 flex-1">
                  <Text className="font-medium text-gray-900">{action.title}</Text>
                  <Text className="text-gray-600 text-sm">{action.subtitle}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Support Categories */}
        <View className="bg-white rounded-2xl p-5 mb-6">
          <Text className="text-lg font-semibold mb-4">What can we help you with?</Text>
          
          <View className="flex-row flex-wrap -mx-2">
            {supportCategories.map((category) => (
              <TouchableOpacity
                key={category.id}
                onPress={() => setSelectedCategory(category.id)}
                className={`w-1/2 px-2 mb-4`}
              >
                <View className={`border rounded-xl p-4 h-24 ${
                  selectedCategory === category.id 
                    ? 'border-black bg-gray-50' 
                    : category.color
                }`}>
                  <Ionicons 
                    name={category.icon} 
                    size={24} 
                    color={selectedCategory === category.id ? '#000' : category.color.split(' ')[2].split('-')[1]} 
                  />
                  <Text className={`font-medium text-sm mt-2 ${
                    selectedCategory === category.id ? 'text-black' : 'text-gray-900'
                  }`}>
                    {category.title}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Message Form */}
        {selectedCategory && (
          <View className="bg-white rounded-2xl p-5 mb-6">
            <Text className="text-lg font-semibold mb-4">Describe your issue</Text>
            
            <TextInput
              className="border border-gray-300 rounded-xl p-4 h-32 text-top"
              placeholder="Please provide details about your issue..."
              value={message}
              onChangeText={setMessage}
              multiline
              textAlignVertical="top"
            />
            
            <Button
              title="Send Message"
              onPress={handleSubmitMessage}
              className="mt-4"
              size="large"
            />
          </View>
        )}

        {/* FAQ Section */}
        <View className="bg-white rounded-2xl p-5 mb-6">
          <Text className="text-lg font-semibold mb-4">Frequently Asked Questions</Text>
          
          {faqItems.map((faq, index) => (
            <View key={index} className="mb-4 last:mb-0">
              <Text className="font-medium text-gray-900 mb-2">{faq.question}</Text>
              <Text className="text-gray-600 text-sm leading-5">{faq.answer}</Text>
              {index < faqItems.length - 1 && <View className="border-b border-gray-100 mt-4" />}
            </View>
          ))}
        </View>

        {/* Contact Information */}
        <View className="bg-white rounded-2xl p-5 mb-6">
          <Text className="text-lg font-semibold mb-4">Contact Information</Text>
          
          <View className="space-y-3">
            <View className="flex-row items-center">
              <Ionicons name="call" size={20} color="#374151" />
              <Text className="ml-3 text-gray-700">+1-800-SWIFFT (794338)</Text>
            </View>
            
            <View className="flex-row items-center">
              <Ionicons name="mail" size={20} color="#374151" />
              <Text className="ml-3 text-gray-700">support@swifft.com</Text>
            </View>
            
            <View className="flex-row items-center">
              <Ionicons name="time" size={20} color="#374151" />
              <Text className="ml-3 text-gray-700">24/7 Support Available</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}