// import './global.css';
import React, { useState } from 'react';
import { View, Text, TextInput, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Button from '../components/Button';

export default function LoginScreen({ navigation, onLogin }) {
  const [email, setEmail] = useState('demo@swifft.com');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // For demo purposes, accept any email/password
      const mockToken = 'demo_auth_token_' + Date.now();
      await AsyncStorage.setItem('authToken', mockToken);
      await AsyncStorage.setItem('userEmail', email);
      
      onLogin();
    } catch (error) {
      Alert.alert('Error', 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setEmail('demo@swifft.com');
    setPassword('password123');
    setTimeout(() => handleLogin(), 100);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 px-6 justify-center">
          <View className="mb-12">
            <Text className="text-5xl font-extrabold mb-4 text-center">SWIFFT</Text>
            <Text className="text-lg text-gray-500 text-center">Premium Ride Sharing</Text>
          </View>

          <View className="mb-8">
            <Text className="text-2xl font-bold mb-2">Welcome Back</Text>
            <Text className="text-gray-500 mb-8">Sign in to continue your journey</Text>
            
            <Text className="text-sm font-medium mb-2 text-gray-700">Email Address</Text>
            <TextInput 
              className="border border-gray-300 rounded-xl px-4 py-4 mb-4 text-base" 
              placeholder="Enter your email"
              value={email} 
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
            
            <Text className="text-sm font-medium mb-2 text-gray-700">Password</Text>
            <TextInput 
              className="border border-gray-300 rounded-xl px-4 py-4 mb-6 text-base" 
              secureTextEntry 
              placeholder="Enter your password"
              value={password} 
              onChangeText={setPassword}
            />
            
            <Button 
              title="Sign In" 
              onPress={handleLogin}
              loading={loading}
              size="large"
              className="mb-4"
            />
            
            <Button 
              title="Try Demo Account" 
              onPress={handleDemoLogin}
              variant="secondary"
              size="large"
            />
          </View>

          <View className="items-center">
            <Text className="text-gray-500 text-sm">
              Don't have an account? Contact support
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}