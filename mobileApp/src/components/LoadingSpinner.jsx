import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';

export default function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <View className="flex-1 justify-center items-center bg-white">
      <ActivityIndicator size="large" color="#000000" />
      <Text className="mt-4 text-gray-600 text-center">{message}</Text>
    </View>
  );
}