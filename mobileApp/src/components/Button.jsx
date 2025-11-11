import React from 'react';
import { Text, TouchableOpacity, ActivityIndicator } from 'react-native';

export default function Button({ 
  title, 
  onPress, 
  className = '', 
  variant = 'primary',
  disabled = false,
  loading = false,
  size = 'medium'
}) {
  const getButtonStyles = () => {
    let baseStyles = 'rounded-2xl px-5 py-3 flex-row justify-center items-center ';
    
    if (size === 'large') {
      baseStyles += 'px-6 py-4 ';
    } else if (size === 'small') {
      baseStyles += 'px-3 py-2 ';
    }

    if (disabled || loading) {
      baseStyles += 'bg-gray-300 ';
    } else {
      switch (variant) {
        case 'primary':
          baseStyles += 'bg-black ';
          break;
        case 'secondary':
          baseStyles += 'bg-gray-100 border border-gray-300 ';
          break;
        case 'success':
          baseStyles += 'bg-green-500 ';
          break;
        case 'danger':
          baseStyles += 'bg-red-500 ';
          break;
        default:
          baseStyles += 'bg-black ';
      }
    }

    return baseStyles + className;
  };

  const getTextStyles = () => {
    let textStyles = 'font-semibold text-center ';
    
    if (size === 'large') {
      textStyles += 'text-lg ';
    } else if (size === 'small') {
      textStyles += 'text-sm ';
    } else {
      textStyles += 'text-base ';
    }

    if (disabled || loading) {
      textStyles += 'text-gray-500 ';
    } else {
      switch (variant) {
        case 'primary':
          textStyles += 'text-white ';
          break;
        case 'secondary':
          textStyles += 'text-gray-700 ';
          break;
        case 'success':
        case 'danger':
          textStyles += 'text-white ';
          break;
        default:
          textStyles += 'text-white ';
      }
    }

    return textStyles;
  };

  return (
    <TouchableOpacity 
      onPress={onPress} 
      className={getButtonStyles()}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading && (
        <ActivityIndicator 
          size="small" 
          color={variant === 'secondary' ? '#374151' : '#ffffff'} 
          style={{ marginRight: 8 }}
        />
      )}
      <Text className={getTextStyles()}>{title}</Text>
    </TouchableOpacity>
  );
}