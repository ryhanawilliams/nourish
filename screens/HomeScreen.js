import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { recipes } from '../services/supabase';
import RecipeCard from '../components/RecipeCard';
import FilterBar from '../components/FilterBar';

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const [featuredRecipes, setFeaturedRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filters, setFilters] = useState({
    dietary: [],
    maxCost: null,
    allergens: []
  });

  useEffect(() => {
    loadFeaturedRecipes();
  }, [filters]);

  const loadFeaturedRecipes = async () => {
    try {
      setLoading(true);
      const { data, error } = await recipes.getAll(filters);
      if (error) throw error;
      
      // For demo purposes, limit to 6 recipes and add some mock data
      const mockRecipes = [
        {
          id: 1,
          title: "Cozy Vegetable Stew",
          image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400",
          cost_estimate: 8,
          tags: ["vegetarian", "gluten-free", "budget-friendly"],
          prep_time: "30 min",
          servings: 4
        },
        {
          id: 2,
          title: "Quinoa Buddha Bowl",
          image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400",
          cost_estimate: 12,
          tags: ["vegan", "protein-rich", "nutritious"],
          prep_time: "25 min",
          servings: 2
        },
        {
          id: 3,
          title: "Chicken & Rice Bowl",
          image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
          cost_estimate: 10,
          tags: ["high-protein", "balanced", "quick"],
          prep_time: "20 min",
          servings: 3
        },
        {
          id: 4,
          title: "Lentil Curry",
          image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400",
          cost_estimate: 6,
          tags: ["vegan", "budget-friendly", "spicy"],
          prep_time: "35 min",
          servings: 4
        },
        {
          id: 5,
          title: "Greek Salad",
          image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400",
          cost_estimate: 8,
          tags: ["vegetarian", "fresh", "mediterranean"],
          prep_time: "15 min",
          servings: 2
        },
        {
          id: 6,
          title: "Sweet Potato Tacos",
          image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400",
          cost_estimate: 9,
          tags: ["vegetarian", "mexican", "colorful"],
          prep_time: "25 min",
          servings: 3
        }
      ];
      
      setFeaturedRecipes(mockRecipes);
    } catch (error) {
      console.error('Error loading recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadFeaturedRecipes();
    setRefreshing(false);
  };

  const handleRecipePress = (recipe) => {
    navigation.navigate('RecipeDetails', { recipe });
  };

  const handleFavorite = (recipeId) => {
    // TODO: Implement favorite functionality
    console.log('Toggle favorite for recipe:', recipeId);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <View className="flex-1 bg-cream">
      <ScrollView
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View className="bg-white px-6 py-6 rounded-b-3xl shadow-rustic">
          <Text className="text-2xl font-display text-neutral-800 mb-1">
            {getGreeting()}, {user?.email?.split('@')[0] || 'Chef'}! 👋
          </Text>
          <Text className="text-neutral-600 font-body">
            Ready to discover some delicious recipes?
          </Text>
        </View>

        <View className="px-6 py-6">
          {/* Quick Actions */}
          <View className="flex-row space-x-3 mb-6">
            <TouchableOpacity
              onPress={() => navigation.navigate('Recipes')}
              className="flex-1 bg-primary-500 rounded-xl py-4 items-center"
            >
              <Ionicons name="restaurant" size={24} color="white" />
              <Text className="text-white font-body font-semibold mt-1">
                Browse All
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

          {/* Filters */}
          <FilterBar filters={filters} onFiltersChange={handleFiltersChange} />

          {/* Featured Recipes */}
          <View className="mt-8">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-2xl font-display text-neutral-800">
                Featured Recipes
              </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('Recipes')}
                className="flex-row items-center"
              >
                <Text className="text-primary-500 font-body mr-1">View All</Text>
                <Ionicons name="arrow-forward" size={16} color="#ef4444" />
              </TouchableOpacity>
            </View>

            {loading ? (
              <View className="items-center py-12">
                <Text className="text-neutral-500 font-body">Loading recipes...</Text>
              </View>
            ) : (
              <View className="items-center">
                {featuredRecipes.map((recipe) => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    onPress={() => handleRecipePress(recipe)}
                    onFavorite={() => handleFavorite(recipe.id)}
                    isFavorited={false} // TODO: Get from favorites state
                  />
                ))}
              </View>
            )}
          </View>

          {/* Tips Section */}
          <View className="mt-8 bg-white rounded-2xl p-6 shadow-rustic">
            <Text className="text-xl font-display text-neutral-800 mb-3">
              💡 Cooking Tip
            </Text>
            <Text className="text-neutral-600 font-body leading-6">
              Plan your meals ahead and buy ingredients in bulk to save money. 
              Seasonal vegetables are often cheaper and more flavorful!
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
