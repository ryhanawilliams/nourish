import { createClient } from '@supabase/supabase-js';

// Replace with your actual Supabase URL and anon key
const supabaseUrl = 'YOUR_SUPABASE_URL';
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Authentication functions
export const auth = {
  // Sign up with email and password
  signUp: async (email, password) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    return { data, error };
  },

  // Sign in with email and password
  signIn: async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  },

  // Sign out
  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
  },

  // Get current user
  getCurrentUser: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    return user;
  },

  // Listen to auth changes
  onAuthStateChange: (callback) => {
    return supabase.auth.onAuthStateChange(callback);
  },
};

// User preferences functions
export const userPreferences = {
  // Get user preferences
  get: async (userId) => {
    const { data, error } = await supabase
      .from('users')
      .select('preferences')
      .eq('id', userId)
      .single();
    return { data, error };
  },

  // Update user preferences
  update: async (userId, preferences) => {
    const { data, error } = await supabase
      .from('users')
      .update({ preferences })
      .eq('id', userId);
    return { data, error };
  },
};

// Recipe functions
export const recipes = {
  // Get all recipes with optional filters
  getAll: async (filters = {}) => {
    let query = supabase
      .from('recipes')
      .select('*')
      .order('title');

    // Apply filters
    if (filters.dietary) {
      query = query.contains('tags', [filters.dietary]);
    }
    if (filters.maxCost) {
      query = query.lte('cost_estimate', filters.maxCost);
    }
    if (filters.allergens) {
      query = query.not('tags', 'cs', filters.allergens);
    }

    const { data, error } = await query;
    return { data, error };
  },

  // Get recipe by ID
  getById: async (recipeId) => {
    const { data, error } = await supabase
      .from('recipes')
      .select('*')
      .eq('id', recipeId)
      .single();
    return { data, error };
  },

  // Search recipes by title
  search: async (searchTerm) => {
    const { data, error } = await supabase
      .from('recipes')
      .select('*')
      .ilike('title', `%${searchTerm}%`);
    return { data, error };
  },
};

// Favorites functions
export const favorites = {
  // Get user favorites
  get: async (userId) => {
    const { data, error } = await supabase
      .from('favorites')
      .select(`
        recipe_id,
        recipes (*)
      `)
      .eq('user_id', userId);
    return { data, error };
  },

  // Add recipe to favorites
  add: async (userId, recipeId) => {
    const { data, error } = await supabase
      .from('favorites')
      .insert({ user_id: userId, recipe_id: recipeId });
    return { data, error };
  },

  // Remove recipe from favorites
  remove: async (userId, recipeId) => {
    const { data, error } = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', userId)
      .eq('recipe_id', recipeId);
    return { data, error };
  },

  // Check if recipe is favorited
  isFavorited: async (userId, recipeId) => {
    const { data, error } = await supabase
      .from('favorites')
      .select('*')
      .eq('user_id', userId)
      .eq('recipe_id', recipeId)
      .single();
    return { data: !!data, error };
  },
};
