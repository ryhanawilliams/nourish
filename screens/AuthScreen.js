import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';

export default function AuthScreen() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (isSignUp && password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const { error } = isSignUp
        ? await signUp(email, password)
        : await signIn(email, password);

      if (error) {
        Alert.alert('Error', error);
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-cream"
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        className="flex-1 px-6 py-12"
      >
        {/* Header */}
        <View className="items-center mb-12">
          <Text className="text-4xl font-display text-primary-500 mb-2">
            Nourish
          </Text>
          <Text className="text-lg text-neutral-600 text-center">
            Discover affordable, healthy meals
          </Text>
        </View>

        {/* Auth Form */}
        <View className="bg-white rounded-2xl p-6 shadow-rustic">
          <Text className="text-2xl font-display text-neutral-800 mb-6 text-center">
            {isSignUp ? 'Create Account' : 'Welcome Back'}
          </Text>

          {/* Email Input */}
          <View className="mb-4">
            <Text className="text-neutral-700 mb-2 font-body">Email</Text>
            <TextInput
              className="border border-neutral-300 rounded-xl px-4 py-3 text-neutral-800 font-body"
              placeholder="Enter your email"
              placeholderTextColor="#9CA3AF"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          {/* Password Input */}
          <View className="mb-4">
            <Text className="text-neutral-700 mb-2 font-body">Password</Text>
            <TextInput
              className="border border-neutral-300 rounded-xl px-4 py-3 text-neutral-800 font-body"
              placeholder="Enter your password"
              placeholderTextColor="#9CA3AF"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
            />
          </View>

          {/* Confirm Password Input (Sign Up only) */}
          {isSignUp && (
            <View className="mb-6">
              <Text className="text-neutral-700 mb-2 font-body">Confirm Password</Text>
              <TextInput
                className="border border-neutral-300 rounded-xl px-4 py-3 text-neutral-800 font-body"
                placeholder="Confirm your password"
                placeholderTextColor="#9CA3AF"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                autoCapitalize="none"
              />
            </View>
          )}

          {/* Auth Button */}
          <TouchableOpacity
            className={`bg-primary-500 rounded-xl py-4 mb-4 ${
              loading ? 'opacity-50' : ''
            }`}
            onPress={handleAuth}
            disabled={loading}
          >
            <Text className="text-white text-center font-body text-lg font-semibold">
              {loading
                ? 'Loading...'
                : isSignUp
                ? 'Create Account'
                : 'Sign In'}
            </Text>
          </TouchableOpacity>

          {/* Toggle Auth Mode */}
          <TouchableOpacity
            onPress={() => setIsSignUp(!isSignUp)}
            className="items-center"
          >
            <Text className="text-neutral-600 font-body">
              {isSignUp
                ? 'Already have an account? Sign In'
                : "Don't have an account? Sign Up"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Decorative Elements */}
        <View className="items-center mt-8">
          <View className="w-16 h-16 bg-accent-200 rounded-full items-center justify-center mb-2">
            <Text className="text-2xl">🍽️</Text>
          </View>
          <Text className="text-neutral-500 text-center font-body">
            Your culinary journey starts here
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
