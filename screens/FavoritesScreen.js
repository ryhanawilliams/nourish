import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { favorites } from '../services/supabase';
import RecipeCard from '../components/RecipeCard';

export default function FavoritesScreen({ navigation }) {
  const { user } = useAuth();
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (user) {
      loadFavorites();
    }
  }, [user]);

  const loadFavorites = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const { data, error } = await favorites.get(user.id);
      if (error) throw error;
      
      // For demo purposes, show some mock favorites
      const mockFavorites = [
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
          id: 4,
          title: "Lentil Curry",
          image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400",
          cost_estimate: 6,
          tags: ["vegan", "budget-friendly", "spicy"],
          prep_time: "35 min",
          servings: 4
        }
      ];
      
      setFavoriteRecipes(mockFavorites);
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadFavorites();
    setRefreshing(false);
  };

  const handleRecipePress = (recipe) => {
    navigation.navigate('RecipeDetails', { recipe });
  };

  const handleRemoveFavorite = async (recipeId) => {
    if (!user) return;

    try {
      await favorites.remove(user.id, recipeId);
      setFavoriteRecipes(prev => prev.filter(recipe => recipe.id !== recipeId));
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  };

  const renderRecipe = ({ item }) => (
    <RecipeCard
      recipe={item}
      onPress={() => handleRecipePress(item)}
      onFavorite={() => handleRemoveFavorite(item.id)}
      isFavorited={true}
    />
  );

  if (!user) {
    return (
      <View className="flex-1 bg-cream items-center justify-center px-6">
        <Ionicons name="heart-outline" size={64} color="#9CA3AF" />
        <Text className="text-2xl font-display text-neutral-800 text-center mb-4">
          Sign in to save favorites
        </Text>
        <Text className="text-neutral-600 font-body text-center mb-8 leading-6">
          Create an account to save your favorite recipes and access them anytime
        </Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Profile')}
          className="bg-primary-500 rounded-xl px-8 py-4"
        >
          <Text className="text-white font-body font-semibold text-lg">
            Sign In
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-cream">
      {/* Header */}
      <View className="bg-white px-6 py-6 rounded-b-3xl shadow-rustic">
        <Text className="text-3xl font-display text-neutral-800 mb-2">
          My Favorites
        </Text>
        <Text className="text-neutral-600 font-body">
          Your saved recipes and culinary inspirations
        </Text>
      </View>

      <View className="px-6 py-6">
        {loading ? (
          <View className="items-center py-12">
            <Text className="text-neutral-500 font-body">Loading favorites...</Text>
          </View>
        ) : favoriteRecipes.length === 0 ? (
          <View className="items-center py-12">
            <Ionicons name="heart-outline" size={64} color="#9CA3AF" />
            <Text className="text-xl font-display text-neutral-800 text-center mb-3">
              No favorites yet
            </Text>
            <Text className="text-neutral-600 font-body text-center mb-6 leading-6">
              Start exploring recipes and save the ones you love to cook
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Recipes')}
              className="bg-primary-500 rounded-xl px-6 py-3"
            >
              <Text className="text-white font-body font-semibold">
                Discover Recipes
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* Recipe Count */}
            <View className="mb-4">
              <Text className="text-neutral-600 font-body">
                {favoriteRecipes.length} favorite{favoriteRecipes.length !== 1 ? 's' : ''}
              </Text>
            </View>

            {/* Favorites List */}
            <FlatList
              data={favoriteRecipes}
              renderItem={renderRecipe}
              keyExtractor={(item) => item.id.toString()}
              showsVerticalScrollIndicator={false}
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
              contentContainerStyle={{ paddingBottom: 20 }}
            />
          </>
        )}

        {/* Tips Section */}
        <View className="mt-8 bg-white rounded-2xl p-6 shadow-rustic">
          <Text className="text-xl font-display text-neutral-800 mb-3">
            💡 Pro Tip
          </Text>
          <Text className="text-neutral-600 font-body leading-6">
            Organize your favorites by creating custom collections. 
            Group recipes by cuisine, meal type, or cooking difficulty!
          </Text>
        </View>
      </View>
    </View>
  );
}
