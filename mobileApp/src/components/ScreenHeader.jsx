import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ScreenHeader({ 
  title, 
  showBack = false, 
  onBack, 
  rightComponent,
  backgroundColor = 'bg-white'
}) {
  return (
    <SafeAreaView className={backgroundColor}>
      <View className="flex-row items-center justify-between px-6 py-4 border-b border-gray-100">
        <View className="flex-row items-center flex-1">
          {showBack && (
            <TouchableOpacity onPress={onBack} className="mr-4">
              <Ionicons name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>
          )}
          <Text className="text-xl font-bold text-gray-900">{title}</Text>
        </View>
        {rightComponent && (
          <View>{rightComponent}</View>
        )}
      </View>
    </SafeAreaView>
  );
}