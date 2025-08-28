import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Share,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { favorites } from '../services/supabase';

const { width } = Dimensions.get('window');

export default function RecipeDetailsScreen({ route, navigation }) {
  const { recipe } = route.params;
  const { user } = useAuth();
  const [isFavorited, setIsFavorited] = useState(false);
  const [servings, setServings] = useState(recipe.servings || 4);

  useEffect(() => {
    checkFavoriteStatus();
  }, []);

  const checkFavoriteStatus = async () => {
    if (user) {
      try {
        const { data } = await favorites.isFavorited(user.id, recipe.id);
        setIsFavorited(data);
      } catch (error) {
        console.error('Error checking favorite status:', error);
      }
    }
  };

  const toggleFavorite = async () => {
    if (!user) {
      // TODO: Show login prompt
      return;
    }

    try {
      if (isFavorited) {
        await favorites.remove(user.id, recipe.id);
        setIsFavorited(false);
      } else {
        await favorites.add(user.id, recipe.id);
        setIsFavorited(true);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  const shareRecipe = async () => {
    try {
      await Share.share({
        message: `Check out this delicious recipe: ${recipe.title}`,
        title: recipe.title,
      });
    } catch (error) {
      console.error('Error sharing recipe:', error);
    }
  };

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

  const adjustIngredients = (ingredients, targetServings) => {
    if (!ingredients || !Array.isArray(ingredients)) return [];
    
    const ratio = targetServings / (recipe.servings || 4);
    return ingredients.map(ingredient => {
      // Simple ingredient scaling - this is a basic implementation
      // In a real app, you'd want more sophisticated parsing
      const parts = ingredient.split(' ');
      if (parts.length >= 2 && !isNaN(parseFloat(parts[0]))) {
        const amount = parseFloat(parts[0]) * ratio;
        const unit = parts[1];
        const rest = parts.slice(2).join(' ');
        return `${amount.toFixed(1)} ${unit} ${rest}`.trim();
      }
      return ingredient;
    });
  };

  // Mock ingredients and steps for demo
  const mockIngredients = [
    "2 tbsp olive oil",
    "1 onion, diced",
    "3 cloves garlic, minced",
    "2 carrots, chopped",
    "2 celery stalks, chopped",
    "1 cup lentils",
    "4 cups vegetable broth",
    "1 tsp cumin",
    "1 tsp paprika",
    "Salt and pepper to taste"
  ];

  const mockSteps = [
    "Heat olive oil in a large pot over medium heat. Add diced onion and cook until translucent, about 5 minutes.",
    "Add minced garlic and cook for 1 minute until fragrant.",
    "Add chopped carrots and celery, cook for 3-4 minutes until slightly softened.",
    "Rinse lentils and add to the pot along with vegetable broth, cumin, and paprika.",
    "Bring to a boil, then reduce heat and simmer for 25-30 minutes until lentils are tender.",
    "Season with salt and pepper to taste. Serve hot with fresh herbs if desired."
  ];

  const ingredients = recipe.ingredients || mockIngredients;
  const steps = recipe.steps || mockSteps;

  return (
    <View className="flex-1 bg-cream">
      <ScrollView className="flex-1">
        {/* Recipe Image */}
        <View className="relative">
          <Image
            source={{ uri: recipe.image || 'https://via.placeholder.com/400x300/f3f4f6/9ca3af?text=Recipe' }}
            className="w-full h-64"
            resizeMode="cover"
          />
          
          {/* Back Button */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="absolute top-12 left-4 bg-white rounded-full p-2 shadow-rustic"
          >
            <Ionicons name="arrow-back" size={24} color="#374151" />
          </TouchableOpacity>

          {/* Action Buttons */}
          <View className="absolute top-12 right-4 flex-row space-x-2">
            <TouchableOpacity
              onPress={shareRecipe}
              className="bg-white rounded-full p-2 shadow-rustic"
            >
              <Ionicons name="share-outline" size={24} color="#374151" />
            </TouchableOpacity>
            
            <TouchableOpacity
              onPress={toggleFavorite}
              className="bg-white rounded-full p-2 shadow-rustic"
            >
              <Ionicons
                name={isFavorited ? 'heart' : 'heart-outline'}
                size={24}
                color={isFavorited ? '#ef4444' : '#374151'}
              />
            </TouchableOpacity>
          </View>

          {/* Cost Badge */}
          <View className="absolute bottom-4 right-4 bg-white rounded-full px-3 py-1 shadow-rustic">
            <Text className="text-accent-600 font-body font-semibold">
              {formatCost(recipe.cost_estimate)}
            </Text>
          </View>
        </View>

        {/* Recipe Content */}
        <View className="px-6 py-6">
          {/* Title and Tags */}
          <View className="mb-6">
            <Text className="text-3xl font-display text-neutral-800 mb-3">
              {recipe.title}
            </Text>
            
            <View className="flex-row flex-wrap mb-4">
              {recipe.tags?.map((tag, index) => (
                <View
                  key={index}
                  className={`px-3 py-1 rounded-full mr-2 mb-2 ${getDietaryColor(tag)}`}
                >
                  <Text className="text-sm font-body font-medium">
                    {tag}
                  </Text>
                </View>
              ))}
            </View>

            {/* Quick Info */}
            <View className="flex-row space-x-6">
              <View className="flex-row items-center">
                <Ionicons name="time-outline" size={20} color="#6b7280" />
                <Text className="text-neutral-600 font-body ml-2">
                  {recipe.prep_time || '30 min'}
                </Text>
              </View>
              
              <View className="flex-row items-center">
                <Ionicons name="restaurant-outline" size={20} color="#6b7280" />
                <Text className="text-neutral-600 font-body ml-2">
                  {servings} servings
                </Text>
              </View>
            </View>
          </View>

          {/* Servings Adjuster */}
          <View className="bg-white rounded-2xl p-4 mb-6 shadow-rustic">
            <Text className="text-lg font-display text-neutral-800 mb-3">
              Adjust Servings
            </Text>
            <View className="flex-row items-center justify-center space-x-4">
              <TouchableOpacity
                onPress={() => setServings(Math.max(1, servings - 1))}
                className="w-10 h-10 bg-neutral-200 rounded-full items-center justify-center"
              >
                <Ionicons name="remove" size={20} color="#374151" />
              </TouchableOpacity>
              
              <Text className="text-2xl font-display text-neutral-800 min-w-[60px] text-center">
                {servings}
              </Text>
              
              <TouchableOpacity
                onPress={() => setServings(servings + 1)}
                className="w-10 h-10 bg-primary-500 rounded-full items-center justify-center"
              >
                <Ionicons name="add" size={20} color="white" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Ingredients */}
          <View className="bg-white rounded-2xl p-6 mb-6 shadow-rustic">
            <Text className="text-2xl font-display text-neutral-800 mb-4">
              Ingredients
            </Text>
            <View className="space-y-3">
              {adjustIngredients(ingredients, servings).map((ingredient, index) => (
                <View key={index} className="flex-row items-start">
                  <View className="w-2 h-2 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                  <Text className="text-neutral-700 font-body flex-1 leading-6">
                    {ingredient}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Instructions */}
          <View className="bg-white rounded-2xl p-6 mb-6 shadow-rustic">
            <Text className="text-2xl font-display text-neutral-800 mb-4">
              Instructions
            </Text>
            <View className="space-y-4">
              {steps.map((step, index) => (
                <View key={index} className="flex-row">
                  <View className="w-8 h-8 bg-primary-500 rounded-full items-center justify-center mr-4 flex-shrink-0">
                    <Text className="text-white font-body font-bold">
                      {index + 1}
                    </Text>
                  </View>
                  <Text className="text-neutral-700 font-body flex-1 leading-6">
                    {step}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Nutrition Info */}
          <View className="bg-white rounded-2xl p-6 mb-6 shadow-rustic">
            <Text className="text-2xl font-display text-neutral-800 mb-4">
              Nutrition (per serving)
            </Text>
            <View className="flex-row justify-between">
              <View className="items-center">
                <Text className="text-2xl font-display text-primary-500">320</Text>
                <Text className="text-neutral-600 font-body">Calories</Text>
              </View>
              <View className="items-center">
                <Text className="text-2xl font-display text-primary-500">18g</Text>
                <Text className="text-neutral-600 font-body">Protein</Text>
              </View>
              <View className="items-center">
                <Text className="text-2xl font-display text-primary-500">12g</Text>
                <Text className="text-neutral-600 font-body">Fiber</Text>
              </View>
              <View className="items-center">
                <Text className="text-2xl font-display text-primary-500">8g</Text>
                <Text className="text-neutral-600 font-body">Fat</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
