import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function FilterBar({ filters, onFiltersChange }) {
  const [showModal, setShowModal] = useState(false);
  const [localFilters, setLocalFilters] = useState(filters);

  const dietaryOptions = [
    'vegan', 'vegetarian', 'gluten-free', 'dairy-free', 'nut-free', 'low-carb'
  ];

  const budgetOptions = [
    { label: 'Budget ($)', value: 5 },
    { label: 'Mid-range ($$)', value: 10 },
    { label: 'Premium ($$$)', value: 15 }
  ];

  const applyFilters = () => {
    onFiltersChange(localFilters);
    setShowModal(false);
  };

  const resetFilters = () => {
    const resetFilters = {
      dietary: [],
      maxCost: null,
      allergens: []
    };
    setLocalFilters(resetFilters);
    onFiltersChange(resetFilters);
  };

  const toggleDietary = (option) => {
    setLocalFilters(prev => ({
      ...prev,
      dietary: prev.dietary.includes(option)
        ? prev.dietary.filter(item => item !== option)
        : [...prev.dietary, option]
    }));
  };

  const toggleAllergen = (allergen) => {
    setLocalFilters(prev => ({
      ...prev,
      allergens: prev.allergens.includes(allergen)
        ? prev.allergens.filter(item => item !== allergen)
        : [...prev.allergens, allergen]
    }));
  };

  const setMaxCost = (cost) => {
    setLocalFilters(prev => ({
      ...prev,
      maxCost: prev.maxCost === cost ? null : cost
    }));
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (localFilters.dietary.length > 0) count++;
    if (localFilters.maxCost) count++;
    if (localFilters.allergens.length > 0) count++;
    return count;
  };

  return (
    <>
      {/* Filter Button */}
      <TouchableOpacity
        onPress={() => setShowModal(true)}
        className="bg-white rounded-xl px-4 py-3 flex-row items-center justify-between shadow-rustic"
      >
        <View className="flex-row items-center">
          <Ionicons name="filter" size={20} color="#ef4444" />
          <Text className="text-neutral-800 font-body ml-2">Filters</Text>
          {getActiveFiltersCount() > 0 && (
            <View className="bg-primary-500 rounded-full w-5 h-5 items-center justify-center ml-2">
              <Text className="text-white text-xs font-body font-bold">
                {getActiveFiltersCount()}
              </Text>
            </View>
          )}
        </View>
        <Ionicons name="chevron-down" size={20} color="#6b7280" />
      </TouchableOpacity>

      {/* Filter Modal */}
      <Modal
        visible={showModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View className="flex-1 bg-cream">
          {/* Header */}
          <View className="bg-white px-6 py-4 border-b border-neutral-200">
            <View className="flex-row items-center justify-between">
              <Text className="text-2xl font-display text-neutral-800">Filters</Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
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
                {dietaryOptions.map((option) => (
                  <TouchableOpacity
                    key={option}
                    onPress={() => toggleDietary(option)}
                    className={`px-4 py-2 rounded-full mr-3 mb-3 ${
                      localFilters.dietary.includes(option)
                        ? 'bg-primary-500'
                        : 'bg-white border border-neutral-300'
                    }`}
                  >
                    <Text
                      className={`font-body ${
                        localFilters.dietary.includes(option)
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

            {/* Budget */}
            <View className="mb-8">
              <Text className="text-lg font-display text-neutral-800 mb-4">
                Budget
              </Text>
              <View className="flex-row flex-wrap">
                {budgetOptions.map((budget) => (
                  <TouchableOpacity
                    key={budget.value}
                    onPress={() => setMaxCost(budget.value)}
                    className={`px-4 py-2 rounded-full mr-3 mb-3 ${
                      localFilters.maxCost === budget.value
                        ? 'bg-accent-500'
                        : 'bg-white border border-neutral-300'
                    }`}
                  >
                    <Text
                      className={`font-body ${
                        localFilters.maxCost === budget.value
                          ? 'text-white'
                          : 'text-neutral-700'
                      }`}
                    >
                      {budget.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Common Allergens */}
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
                      localFilters.allergens.includes(allergen)
                        ? 'bg-red-500'
                        : 'bg-white border border-neutral-300'
                    }`}
                  >
                    <Text
                      className={`font-body ${
                        localFilters.allergens.includes(allergen)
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
          </ScrollView>

          {/* Action Buttons */}
          <View className="bg-white px-6 py-4 border-t border-neutral-200">
            <View className="flex-row space-x-3">
              <TouchableOpacity
                onPress={resetFilters}
                className="flex-1 bg-neutral-200 rounded-xl py-3"
              >
                <Text className="text-neutral-700 font-body text-center font-semibold">
                  Reset
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={applyFilters}
                className="flex-1 bg-primary-500 rounded-xl py-3"
              >
                <Text className="text-white font-body text-center font-semibold">
                  Apply Filters
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}
