// import './global.css';
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Button from '../components/Button';

export default function WalletScreen({ navigation }) {
  const [balance, setBalance] = useState(45.80);
  const [addAmount, setAddAmount] = useState('');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card');

  const transactions = [
    {
      id: '1',
      type: 'ride',
      description: 'Ride to Airport',
      amount: -28.50,
      date: '2024-11-03',
      time: '2:30 PM',
      status: 'completed'
    },
    {
      id: '2',
      type: 'add_money',
      description: 'Added to wallet',
      amount: +50.00,
      date: '2024-11-02',
      time: '10:15 AM',
      status: 'completed'
    },
    {
      id: '3',
      type: 'ride',
      description: 'Ride to Downtown',
      amount: -15.75,
      date: '2024-11-02',
      time: '8:45 AM',
      status: 'completed'
    },
    {
      id: '4',
      type: 'refund',
      description: 'Ride cancellation refund',
      amount: +22.00,
      date: '2024-11-01',
      time: '6:20 PM',
      status: 'completed'
    },
    {
      id: '5',
      type: 'ride',
      description: 'Ride to Mall',
      amount: -18.25,
      date: '2024-11-01',
      time: '3:15 PM',
      status: 'completed'
    }
  ];

  const paymentMethods = [
    {
      id: 'card',
      name: 'Credit Card',
      details: '•••• 4242',
      icon: 'card',
      type: 'Visa'
    },
    {
      id: 'bank',
      name: 'Bank Account',
      details: '•••• 8901',
      icon: 'business',
      type: 'Chase'
    },
    {
      id: 'paypal',
      name: 'PayPal',
      details: 'user@email.com',
      icon: 'logo-paypal',
      type: 'PayPal'
    }
  ];

  const quickAmounts = ['10', '25', '50', '100'];

  const handleAddMoney = () => {
    const amount = parseFloat(addAmount);
    if (!amount || amount <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    Alert.alert(
      'Add Money',
      `Add $${amount.toFixed(2)} to your wallet?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Add Money',
          onPress: () => {
            setBalance(balance + amount);
            setAddAmount('');
            Alert.alert('Success', `$${amount.toFixed(2)} added to your wallet`);
          }
        }
      ]
    );
  };

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'ride': return 'car';
      case 'add_money': return 'add-circle';
      case 'refund': return 'refresh-circle';
      default: return 'wallet';
    }
  };

  const getTransactionColor = (amount) => {
    return amount > 0 ? 'text-green-600' : 'text-red-600';
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="bg-white px-6 py-4 border-b border-gray-100">
        <Text className="text-2xl font-bold text-gray-900">Wallet</Text>
      </View>

      <ScrollView className="flex-1">
        {/* Balance Card */}
        <View className="mx-6 mt-6 mb-6">
          <View className="bg-gradient-to-r from-black to-gray-800 rounded-2xl p-6">
            <Text className="text-white text-lg mb-2">Available Balance</Text>
            <Text className="text-white text-4xl font-bold mb-4">
              ${balance.toFixed(2)}
            </Text>
            <View className="flex-row justify-between items-center">
              <Text className="text-gray-300">SWIFFT Wallet</Text>
              <Ionicons name="wallet" size={24} color="#ffffff" />
            </View>
          </View>
        </View>

        {/* Add Money Section */}
        <View className="bg-white mx-6 rounded-2xl p-5 mb-6">
          <Text className="text-lg font-semibold mb-4">Add Money</Text>
          
          {/* Quick Amount Buttons */}
          <View className="flex-row justify-between mb-4">
            {quickAmounts.map((amount) => (
              <TouchableOpacity
                key={amount}
                onPress={() => setAddAmount(amount)}
                className={`flex-1 py-3 mx-1 rounded-xl border ${
                  addAmount === amount 
                    ? 'bg-black border-black' 
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <Text className={`text-center font-medium ${
                  addAmount === amount ? 'text-white' : 'text-gray-700'
                }`}>
                  ${amount}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Custom Amount Input */}
          <TextInput
            className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
            placeholder="Enter custom amount"
            value={addAmount}
            onChangeText={setAddAmount}
            keyboardType="numeric"
          />

          {/* Payment Methods */}
          <Text className="font-medium mb-3">Payment Method</Text>
          {paymentMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              onPress={() => setSelectedPaymentMethod(method.id)}
              className={`flex-row items-center justify-between p-4 rounded-xl mb-2 border ${
                selectedPaymentMethod === method.id
                  ? 'border-black bg-gray-50'
                  : 'border-gray-200'
              }`}
            >
              <View className="flex-row items-center">
                <View className="bg-gray-100 rounded-full p-2 mr-3">
                  <Ionicons name={method.icon} size={20} color="#374151" />
                </View>
                <View>
                  <Text className="font-medium text-gray-900">{method.name}</Text>
                  <Text className="text-gray-600 text-sm">{method.details}</Text>
                </View>
              </View>
              <Text className="text-gray-500 text-sm">{method.type}</Text>
            </TouchableOpacity>
          ))}

          <Button
            title="Add Money"
            onPress={handleAddMoney}
            className="mt-4"
            size="large"
          />
        </View>

        {/* Transaction History */}
        <View className="bg-white mx-6 rounded-2xl p-5 mb-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-semibold">Recent Transactions</Text>
            <TouchableOpacity>
              <Text className="text-blue-600 font-medium">View All</Text>
            </TouchableOpacity>
          </View>

          {transactions.map((transaction) => (
            <View key={transaction.id} className="flex-row items-center justify-between py-4 border-b border-gray-100 last:border-b-0">
              <View className="flex-row items-center flex-1">
                <View className="bg-gray-100 rounded-full p-2 mr-3">
                  <Ionicons 
                    name={getTransactionIcon(transaction.type)} 
                    size={20} 
                    color="#374151" 
                  />
                </View>
                <View className="flex-1">
                  <Text className="font-medium text-gray-900 mb-1">
                    {transaction.description}
                  </Text>
                  <Text className="text-gray-500 text-sm">
                    {transaction.date} • {transaction.time}
                  </Text>
                </View>
              </View>
              
              <View className="items-end">
                <Text className={`font-bold text-lg ${getTransactionColor(transaction.amount)}`}>
                  {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                </Text>
                <Text className="text-gray-500 text-xs capitalize">
                  {transaction.status}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Wallet Features */}
        <View className="bg-white mx-6 rounded-2xl p-5 mb-6">
          <Text className="text-lg font-semibold mb-4">Wallet Features</Text>
          
          <TouchableOpacity className="flex-row items-center justify-between py-4 border-b border-gray-100">
            <View className="flex-row items-center">
              <Ionicons name="shield-checkmark" size={24} color="#10B981" />
              <View className="ml-3">
                <Text className="font-medium">Auto-reload</Text>
                <Text className="text-gray-600 text-sm">Automatically add money when low</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between py-4 border-b border-gray-100">
            <View className="flex-row items-center">
              <Ionicons name="gift" size={24} color="#F59E0B" />
              <View className="ml-3">
                <Text className="font-medium">Referral Rewards</Text>
                <Text className="text-gray-600 text-sm">Earn money by inviting friends</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between py-4">
            <View className="flex-row items-center">
              <Ionicons name="card" size={24} color="#3B82F6" />
              <View className="ml-3">
                <Text className="font-medium">Payment Methods</Text>
                <Text className="text-gray-600 text-sm">Manage your payment options</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}