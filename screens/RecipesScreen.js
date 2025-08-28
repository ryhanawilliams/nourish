import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  RefreshControl,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { recipes } from '../services/supabase';
import RecipeCard from '../components/RecipeCard';
import FilterBar from '../components/FilterBar';

export default function RecipesScreen({ navigation }) {
  const [allRecipes, setAllRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    dietary: [],
    maxCost: null,
    allergens: []
  });

  useEffect(() => {
    loadRecipes();
  }, [filters]);

  useEffect(() => {
    filterRecipes();
  }, [searchQuery, allRecipes]);

  const loadRecipes = async () => {
    try {
      setLoading(true);
      const { data, error } = await recipes.getAll(filters);
      if (error) throw error;
      
      // For demo purposes, add more mock recipes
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
        },
        {
          id: 7,
          title: "Pasta Primavera",
          image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400",
          cost_estimate: 11,
          tags: ["vegetarian", "italian", "pasta"],
          prep_time: "25 min",
          servings: 4
        },
        {
          id: 8,
          title: "Fish Tacos",
          image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400",
          cost_estimate: 14,
          tags: ["seafood", "mexican", "healthy"],
          prep_time: "30 min",
          servings: 3
        },
        {
          id: 9,
          title: "Mushroom Risotto",
          image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400",
          cost_estimate: 13,
          tags: ["vegetarian", "italian", "creamy"],
          prep_time: "40 min",
          servings: 3
        },
        {
          id: 10,
          title: "Chickpea Salad",
          image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400",
          cost_estimate: 7,
          tags: ["vegan", "protein-rich", "quick"],
          prep_time: "15 min",
          servings: 2
        }
      ];
      
      setAllRecipes(mockRecipes);
    } catch (error) {
      console.error('Error loading recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterRecipes = () => {
    let filtered = allRecipes;
    
    // Apply search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(recipe =>
        recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    setFilteredRecipes(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadRecipes();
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

  const clearSearch = () => {
    setSearchQuery('');
  };

  const renderRecipe = ({ item }) => (
    <RecipeCard
      recipe={item}
      onPress={() => handleRecipePress(item)}
      onFavorite={() => handleFavorite(item.id)}
      isFavorited={false} // TODO: Get from favorites state
    />
  );

  return (
    <View className="flex-1 bg-cream">
      {/* Header */}
      <View className="bg-white px-6 py-6 rounded-b-3xl shadow-rustic">
        <Text className="text-3xl font-display text-neutral-800 mb-2">
          Recipes
        </Text>
        <Text className="text-neutral-600 font-body">
          Discover delicious meals that fit your lifestyle
        </Text>
      </View>

      <View className="px-6 py-6">
        {/* Search Bar */}
        <View className="relative mb-6">
          <TextInput
            className="bg-white border border-neutral-300 rounded-xl px-4 py-3 pl-12 pr-12 text-neutral-800 font-body"
            placeholder="Search recipes..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <Ionicons
            name="search"
            size={20}
            color="#9CA3AF"
            style={{ position: 'absolute', left: 16, top: 16 }}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={clearSearch}
              style={{ position: 'absolute', right: 16, top: 16 }}
            >
              <Ionicons name="close-circle" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          )}
        </View>

        {/* Filters */}
        <FilterBar filters={filters} onFiltersChange={handleFiltersChange} />

        {/* Recipe Count */}
        <View className="mt-6 mb-4">
          <Text className="text-neutral-600 font-body">
            {filteredRecipes.length} recipe{filteredRecipes.length !== 1 ? 's' : ''} found
          </Text>
        </View>

        {/* Recipes List */}
        {loading ? (
          <View className="items-center py-12">
            <Text className="text-neutral-500 font-body">Loading recipes...</Text>
          </View>
        ) : filteredRecipes.length === 0 ? (
          <View className="items-center py-12">
            <Ionicons name="restaurant-outline" size={64} color="#9CA3AF" />
            <Text className="text-neutral-500 font-body text-center mt-4">
              {searchQuery.trim() 
                ? `No recipes found for "${searchQuery}"`
                : 'No recipes match your current filters'
              }
            </Text>
            <TouchableOpacity
              onPress={() => {
                setSearchQuery('');
                setFilters({ dietary: [], maxCost: null, allergens: [] });
              }}
              className="mt-4 bg-primary-500 rounded-xl px-6 py-3"
            >
              <Text className="text-white font-body font-semibold">
                Clear Filters
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={filteredRecipes}
            renderItem={renderRecipe}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
      </View>
    </View>
  );
}
