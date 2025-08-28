import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function RecipeCard({ recipe, onPress, onFavorite, isFavorited }) {
  const formatCost = (cost) => {
    if (cost <= 5) return '$';
    if (cost <= 10) return '$$';
    return '$$$';
  };

  const getDietaryColor = (tag) => {
    const colors = {
      'vegan': 'bg-green-100 text-green-800',
      'vegetarian': 'bg-green-100 text-green-800',
      'gluten-free': 'bg-blue-100 text-blue-800',
      'dairy-free': 'bg-purple-100 text-purple-800',
      'nut-free': 'bg-yellow-100 text-yellow-800',
      'low-carb': 'bg-orange-100 text-orange-800',
    };
    return colors[tag] || 'bg-neutral-100 text-neutral-800';
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white rounded-2xl mb-4 shadow-rustic overflow-hidden"
      style={{ width: width - 32 }}
    >
      {/* Recipe Image */}
      <View className="relative">
        <Image
          source={{ uri: recipe.image || 'https://via.placeholder.com/300x200/f3f4f6/9ca3af?text=Recipe' }}
          className="w-full h-48"
          resizeMode="cover"
        />
        
        {/* Cost Badge */}
        <View className="absolute top-3 right-3 bg-white rounded-full px-3 py-1">
          <Text className="text-accent-600 font-body font-semibold">
            {formatCost(recipe.cost_estimate)}
          </Text>
        </View>

        {/* Favorite Button */}
        <TouchableOpacity
          onPress={onFavorite}
          className="absolute top-3 left-3 bg-white rounded-full p-2"
        >
          <Ionicons
            name={isFavorited ? 'heart' : 'heart-outline'}
            size={20}
            color={isFavorited ? '#ef4444' : '#6b7280'}
          />
        </TouchableOpacity>
      </View>

      {/* Recipe Info */}
      <View className="p-4">
        {/* Title */}
        <Text className="text-xl font-display text-neutral-800 mb-2">
          {recipe.title}
        </Text>

        {/* Tags */}
        <View className="flex-row flex-wrap mb-3">
          {recipe.tags?.slice(0, 3).map((tag, index) => (
            <View
              key={index}
              className={`px-3 py-1 rounded-full mr-2 mb-1 ${getDietaryColor(tag)}`}
            >
              <Text className="text-xs font-body font-medium">
                {tag}
              </Text>
            </View>
          ))}
          {recipe.tags?.length > 3 && (
            <View className="px-3 py-1 rounded-full bg-neutral-100">
              <Text className="text-xs font-body text-neutral-600">
                +{recipe.tags.length - 3}
              </Text>
            </View>
          )}
        </View>

        {/* Quick Info */}
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            <Ionicons name="time-outline" size={16} color="#6b7280" />
            <Text className="text-neutral-600 font-body ml-1">
              {recipe.prep_time || '20 min'}
            </Text>
          </View>
          
          <View className="flex-row items-center">
            <Ionicons name="restaurant-outline" size={16} color="#6b7280" />
            <Text className="text-neutral-600 font-body ml-1">
              {recipe.servings || '4'} servings
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
