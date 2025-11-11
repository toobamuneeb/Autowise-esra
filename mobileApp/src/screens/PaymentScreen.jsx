// import './global.css';
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Button from '../components/Button';
import ScreenHeader from '../components/ScreenHeader';

export default function PaymentScreen({ navigation }) {
  const [amount, setAmount] = useState('25.00');
  const [selectedMethod, setSelectedMethod] = useState('card');
  const [processing, setProcessing] = useState(false);

  const paymentMethods = [
    {
      id: 'card',
      name: 'Credit Card',
      details: '•••• •••• •••• 4242',
      icon: 'card',
      type: 'Visa'
    },
    {
      id: 'wallet',
      name: 'SWIFFT Wallet',
      details: 'Balance: $45.80',
      icon: 'wallet',
      type: 'Wallet'
    },
    {
      id: 'paypal',
      name: 'PayPal',
      details: 'user@example.com',
      icon: 'logo-paypal',
      type: 'PayPal'
    },
    {
      id: 'apple',
      name: 'Apple Pay',
      details: 'Touch ID or Face ID',
      icon: 'logo-apple',
      type: 'Apple Pay'
    }
  ];

  const handlePayment = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    setProcessing(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      Alert.alert(
        'Payment Successful!',
        `$${parseFloat(amount).toFixed(2)} has been processed successfully.`,
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack()
          }
        ]
      );
    } catch (error) {
      Alert.alert('Payment Failed', 'Please try again or use a different payment method.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScreenHeader
        title="Payment"
        showBack={true}
        onBack={() => navigation.goBack()}
      />

      <ScrollView className="flex-1 px-6 py-4">
        {/* Payment Amount */}
        <View className="bg-white rounded-2xl p-6 mb-6">
          <Text className="text-lg font-semibold mb-4">Payment Amount</Text>
          
          <View className="flex-row items-center justify-center mb-6">
            <Text className="text-4xl font-bold text-gray-900">$</Text>
            <TextInput
              className="text-4xl font-bold text-gray-900 ml-2 flex-1"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              placeholder="0.00"
            />
          </View>

          <View className="bg-gray-50 rounded-xl p-4">
            <View className="flex-row justify-between mb-2">
              <Text className="text-gray-600">Subtotal</Text>
              <Text className="text-gray-900">${amount}</Text>
            </View>
            <View className="flex-row justify-between mb-2">
              <Text className="text-gray-600">Service Fee</Text>
              <Text className="text-gray-900">$2.50</Text>
            </View>
            <View className="flex-row justify-between mb-2">
              <Text className="text-gray-600">Tax</Text>
              <Text className="text-gray-900">$1.25</Text>
            </View>
            <View className="border-t border-gray-200 pt-2 mt-2">
              <View className="flex-row justify-between">
                <Text className="font-bold text-gray-900">Total</Text>
                <Text className="font-bold text-gray-900">
                  ${(parseFloat(amount || 0) + 3.75).toFixed(2)}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Payment Methods */}
        <View className="bg-white rounded-2xl p-5 mb-6">
          <Text className="text-lg font-semibold mb-4">Payment Method</Text>
          
          {paymentMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              onPress={() => setSelectedMethod(method.id)}
              className={`flex-row items-center justify-between p-4 rounded-xl mb-3 border ${
                selectedMethod === method.id
                  ? 'border-black bg-gray-50'
                  : 'border-gray-200'
              }`}
            >
              <View className="flex-row items-center flex-1">
                <View className="bg-gray-100 rounded-full p-3 mr-4">
                  <Ionicons name={method.icon} size={24} color="#374151" />
                </View>
                <View className="flex-1">
                  <Text className="font-medium text-gray-900">{method.name}</Text>
                  <Text className="text-gray-600 text-sm">{method.details}</Text>
                </View>
              </View>
              
              <View className="items-end">
                <Text className="text-gray-500 text-sm">{method.type}</Text>
                {selectedMethod === method.id && (
                  <Ionicons name="checkmark-circle" size={20} color="#10B981" />
                )}
              </View>
            </TouchableOpacity>
          ))}

          <TouchableOpacity className="flex-row items-center justify-center py-4 border border-dashed border-gray-300 rounded-xl">
            <Ionicons name="add" size={24} color="#6B7280" />
            <Text className="text-gray-600 ml-2 font-medium">Add New Payment Method</Text>
          </TouchableOpacity>
        </View>

        {/* Security Info */}
        <View className="bg-blue-50 border border-blue-200 rounded-2xl p-5 mb-6">
          <View className="flex-row items-center mb-3">
            <Ionicons name="shield-checkmark" size={24} color="#3B82F6" />
            <Text className="font-semibold text-blue-900 ml-2">Secure Payment</Text>
          </View>
          <Text className="text-blue-800 text-sm">
            Your payment information is encrypted and secure. We use industry-standard security measures to protect your data.
          </Text>
        </View>

        {/* Payment Button */}
        <Button
          title={processing ? 'Processing...' : `Pay $${(parseFloat(amount || 0) + 3.75).toFixed(2)}`}
          onPress={handlePayment}
          loading={processing}
          size="large"
          className="mb-6"
        />

        {/* Terms */}
        <View className="items-center mb-6">
          <Text className="text-gray-500 text-sm text-center">
            By proceeding, you agree to our{' '}
            <Text className="text-blue-600 underline">Terms of Service</Text>
            {' '}and{' '}
            <Text className="text-blue-600 underline">Privacy Policy</Text>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}