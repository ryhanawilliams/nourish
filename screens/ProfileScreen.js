import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { userPreferences } from '../services/supabase';

export default function ProfileScreen({ navigation }) {
  const { user, signOut } = useAuth();
  const [preferences, setPreferences] = useState({
    dietary: [],
    allergens: [],
    budget: 15,
    notifications: true,
    mealPlanning: false
  });
  const [showPreferencesModal, setShowPreferencesModal] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      loadUserPreferences();
    }
  }, [user]);

  const loadUserPreferences = async () => {
    try {
      const { data, error } = await userPreferences.get(user.id);
      if (error) throw error;
      if (data?.preferences) {
        setPreferences(prev => ({ ...prev, ...data.preferences }));
      }
    } catch (error) {
      console.error('Error loading preferences:', error);
    }
  };

  const savePreferences = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const { error } = await userPreferences.update(user.id, preferences);
      if (error) throw error;
      
      setShowPreferencesModal(false);
      Alert.alert('Success', 'Preferences saved successfully!');
    } catch (error) {
      console.error('Error saving preferences:', error);
      Alert.alert('Error', 'Failed to save preferences');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: signOut }
      ]
    );
  };

  const toggleDietary = (option) => {
    setPreferences(prev => ({
      ...prev,
      dietary: prev.dietary.includes(option)
        ? prev.dietary.filter(item => item !== option)
        : [...prev.dietary, option]
    }));
  };

  const toggleAllergen = (allergen) => {
    setPreferences(prev => ({
      ...prev,
      allergens: prev.allergens.includes(allergen)
        ? prev.allergens.filter(item => item !== allergen)
        : [...prev.allergens, allergen]
    }));
  };

  const setBudget = (budget) => {
    setPreferences(prev => ({ ...prev, budget }));
  };

  if (!user) {
    return (
      <View className="flex-1 bg-cream items-center justify-center px-6">
        <Ionicons name="person-outline" size={64} color="#9CA3AF" />
        <Text className="text-2xl font-display text-neutral-800 text-center mb-4">
          Welcome to Nourish
        </Text>
        <Text className="text-neutral-600 font-body text-center mb-8 leading-6">
          Sign in to personalize your experience, save favorites, and discover recipes tailored to your preferences
        </Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Auth')}
          className="bg-primary-500 rounded-xl px-8 py-4"
        >
          <Text className="text-white font-body font-semibold text-lg">
            Get Started
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-cream">
      <ScrollView className="flex-1">
        {/* Header */}
        <View className="bg-white px-6 py-6 rounded-b-3xl shadow-rustic">
          <View className="items-center">
            <View className="w-20 h-20 bg-primary-100 rounded-full items-center justify-center mb-4">
              <Ionicons name="person" size={40} color="#ef4444" />
            </View>
            <Text className="text-2xl font-display text-neutral-800 mb-1">
              {user.email?.split('@')[0] || 'Chef'}
            </Text>
            <Text className="text-neutral-600 font-body">
              {user.email}
            </Text>
          </View>
        </View>

        <View className="px-6 py-6">
          {/* Quick Actions */}
          <View className="flex-row space-x-3 mb-6">
            <TouchableOpacity
              onPress={() => setShowPreferencesModal(true)}
              className="flex-1 bg-primary-500 rounded-xl py-4 items-center"
            >
              <Ionicons name="settings" size={24} color="white" />
              <Text className="text-white font-body font-semibold mt-1">
                Preferences
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              onPress={() => navigation.navigate('Favorites')}
              className="flex-1 bg-accent-500 rounded-xl py-4 items-center"
            >
              <Ionicons name="heart" size={24} color="white" />
              <Text className="text-white font-body font-semibold mt-1">
                Favorites
              </Text>
            </TouchableOpacity>
          </View>

          {/* Current Preferences Summary */}
          <View className="bg-white rounded-2xl p-6 mb-6 shadow-rustic">
            <Text className="text-xl font-display text-neutral-800 mb-4">
              Your Preferences
            </Text>
            
            <View className="space-y-3">
              <View className="flex-row justify-between items-center">
                <Text className="text-neutral-700 font-body">Dietary Preferences</Text>
                <Text className="text-neutral-500 font-body">
                  {preferences.dietary.length > 0 
                    ? preferences.dietary.join(', ') 
                    : 'None set'
                  }
                </Text>
              </View>
              
              <View className="flex-row justify-between items-center">
                <Text className="text-neutral-700 font-body">Allergens to Avoid</Text>
                <Text className="text-neutral-500 font-body">
                  {preferences.allergens.length > 0 
                    ? preferences.allergens.join(', ') 
                    : 'None set'
                  }
                </Text>
              </View>
              
              <View className="flex-row justify-between items-center">
                <Text className="text-neutral-700 font-body">Budget</Text>
                <Text className="text-neutral-500 font-body">
                  ${preferences.budget} max per meal
                </Text>
              </View>
            </View>
          </View>

          {/* Settings */}
          <View className="bg-white rounded-2xl p-6 mb-6 shadow-rustic">
            <Text className="text-xl font-display text-neutral-800 mb-4">
              Settings
            </Text>
            
            <View className="space-y-4">
              <View className="flex-row justify-between items-center">
                <View className="flex-row items-center">
                  <Ionicons name="notifications-outline" size={20} color="#6b7280" />
                  <Text className="text-neutral-700 font-body ml-3">Push Notifications</Text>
                </View>
                <Switch
                  value={preferences.notifications}
                  onValueChange={(value) => setPreferences(prev => ({ ...prev, notifications: value }))}
                  trackColor={{ false: '#d1d5db', true: '#ef4444' }}
                  thumbColor={preferences.notifications ? '#ffffff' : '#ffffff'}
                />
              </View>
              
              <View className="flex-row justify-between items-center">
                <View className="flex-row items-center">
                  <Ionicons name="calendar-outline" size={20} color="#6b7280" />
                  <Text className="text-neutral-700 font-body ml-3">Meal Planning</Text>
                </View>
                <Switch
                  value={preferences.mealPlanning}
                  onValueChange={(value) => setPreferences(prev => ({ ...prev, mealPlanning: value }))}
                  trackColor={{ false: '#d1d5db', true: '#ef4444' }}
                  thumbColor={preferences.mealPlanning ? '#ffffff' : '#ffffff'}
                />
              </View>
            </View>
          </View>

          {/* Sign Out */}
          <TouchableOpacity
            onPress={handleSignOut}
            className="bg-red-500 rounded-xl py-4 items-center"
          >
            <Text className="text-white font-body font-semibold text-lg">
              Sign Out
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Preferences Modal */}
      <Modal
        visible={showPreferencesModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View className="flex-1 bg-cream">
          {/* Header */}
          <View className="bg-white px-6 py-4 border-b border-neutral-200">
            <View className="flex-row items-center justify-between">
              <Text className="text-2xl font-display text-neutral-800">Preferences</Text>
              <TouchableOpacity onPress={() => setShowPreferencesModal(false)}>
                <Ionicons name="close" size={24} color="#6b7280" />
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView className="flex-1 px-6 py-6">
            {/* Dietary Preferences */}
            <View className="mb-8">
              <Text className="text-lg font-display text-neutral-800 mb-4">
                Dietary Preferences
              </Text>
              <View className="flex-row flex-wrap">
                {['vegan', 'vegetarian', 'gluten-free', 'dairy-free', 'nut-free', 'low-carb'].map((option) => (
                  <TouchableOpacity
                    key={option}
                    onPress={() => toggleDietary(option)}
                    className={`px-4 py-2 rounded-full mr-3 mb-3 ${
                      preferences.dietary.includes(option)
                        ? 'bg-primary-500'
                        : 'bg-white border border-neutral-300'
                    }`}
                  >
                    <Text
                      className={`font-body ${
                        preferences.dietary.includes(option)
                          ? 'text-white'
                          : 'text-neutral-700'
                      }`}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Allergens */}
            <View className="mb-8">
              <Text className="text-lg font-display text-neutral-800 mb-4">
                Allergens to Avoid
              </Text>
              <View className="flex-row flex-wrap">
                {['nuts', 'dairy', 'eggs', 'shellfish', 'wheat', 'soy'].map((allergen) => (
                  <TouchableOpacity
                    key={allergen}
                    onPress={() => toggleAllergen(allergen)}
                    className={`px-4 py-2 rounded-full mr-3 mb-3 ${
                      preferences.allergens.includes(allergen)
                        ? 'bg-red-500'
                        : 'bg-white border border-neutral-300'
                    }`}
                  >
                    <Text
                      className={`font-body ${
                        preferences.allergens.includes(allergen)
                          ? 'text-white'
                          : 'text-neutral-700'
                      }`}
                    >
                      {allergen}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Budget */}
            <View className="mb-8">
              <Text className="text-lg font-display text-neutral-800 mb-4">
                Budget per Meal
              </Text>
              <View className="flex-row flex-wrap">
                {[5, 10, 15, 20, 25].map((budget) => (
                  <TouchableOpacity
                    key={budget}
                    onPress={() => setBudget(budget)}
                    className={`px-4 py-2 rounded-full mr-3 mb-3 ${
                      preferences.budget === budget
                        ? 'bg-accent-500'
                        : 'bg-white border border-neutral-300'
                    }`}
                  >
                    <Text
                      className={`font-body ${
                        preferences.budget === budget
                          ? 'text-white'
                          : 'text-neutral-700'
                      }`}
                    >
                      ${budget}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>

          {/* Action Buttons */}
          <View className="bg-white px-6 py-4 border-t border-neutral-200">
            <View className="flex-row space-x-3">
              <TouchableOpacity
                onPress={() => setShowPreferencesModal(false)}
                className="flex-1 bg-neutral-200 rounded-xl py-3"
              >
                <Text className="text-neutral-700 font-body text-center font-semibold">
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={savePreferences}
                className="flex-1 bg-primary-500 rounded-xl py-3"
                disabled={loading}
              >
                <Text className="text-white font-body text-center font-semibold">
                  {loading ? 'Saving...' : 'Save Preferences'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
