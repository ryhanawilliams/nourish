-- Nourish App Database Setup
-- Run this in your Supabase SQL editor

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  preferences JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create recipes table
CREATE TABLE IF NOT EXISTS recipes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  image TEXT,
  cost_estimate DECIMAL(5,2) NOT NULL,
  ingredients TEXT[] NOT NULL,
  steps TEXT[] NOT NULL,
  tags TEXT[] DEFAULT '{}',
  prep_time TEXT,
  cook_time TEXT,
  servings INTEGER DEFAULT 4,
  difficulty TEXT DEFAULT 'easy',
  cuisine TEXT,
  nutrition_info JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create favorites table
CREATE TABLE IF NOT EXISTS favorites (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, recipe_id)
);

-- Create meal_plans table (optional feature)
CREATE TABLE IF NOT EXISTS meal_plans (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE,
  planned_date DATE NOT NULL,
  meal_type TEXT CHECK (meal_type IN ('breakfast', 'lunch', 'dinner', 'snack')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE meal_plans ENABLE ROW LEVEL SECURITY;

-- Create policies for users table
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON users
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Create policies for recipes table
CREATE POLICY "Recipes are viewable by everyone" ON recipes
  FOR SELECT USING (true);

CREATE POLICY "Recipes can be created by authenticated users" ON recipes
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Recipes can be updated by creators" ON recipes
  FOR UPDATE USING (auth.uid() IS NOT NULL);

-- Create policies for favorites table
CREATE POLICY "Users can view own favorites" ON favorites
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own favorites" ON favorites
  FOR ALL USING (auth.uid() = user_id);

-- Create policies for meal_plans table
CREATE POLICY "Users can view own meal plans" ON meal_plans
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own meal plans" ON meal_plans
  FOR ALL USING (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_recipes_tags ON recipes USING GIN (tags);
CREATE INDEX IF NOT EXISTS idx_recipes_cost ON recipes (cost_estimate);
CREATE INDEX IF NOT EXISTS idx_favorites_user ON favorites (user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_recipe ON favorites (recipe_id);
CREATE INDEX IF NOT EXISTS idx_meal_plans_user_date ON meal_plans (user_id, planned_date);

-- Insert sample recipe data
INSERT INTO recipes (title, description, image, cost_estimate, ingredients, steps, tags, prep_time, cook_time, servings, difficulty, cuisine, nutrition_info) VALUES
(
  'Cozy Vegetable Stew',
  'A hearty and warming vegetable stew perfect for cold days. Packed with nutritious lentils and seasonal vegetables.',
  'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400',
  8.00,
  ARRAY[
    '2 tbsp olive oil',
    '1 onion, diced',
    '3 cloves garlic, minced',
    '2 carrots, chopped',
    '2 celery stalks, chopped',
    '1 cup lentils',
    '4 cups vegetable broth',
    '1 tsp cumin',
    '1 tsp paprika',
    'Salt and pepper to taste',
    'Fresh herbs for garnish'
  ],
  ARRAY[
    'Heat olive oil in a large pot over medium heat. Add diced onion and cook until translucent, about 5 minutes.',
    'Add minced garlic and cook for 1 minute until fragrant.',
    'Add chopped carrots and celery, cook for 3-4 minutes until slightly softened.',
    'Rinse lentils and add to the pot along with vegetable broth, cumin, and paprika.',
    'Bring to a boil, then reduce heat and simmer for 25-30 minutes until lentils are tender.',
    'Season with salt and pepper to taste. Serve hot with fresh herbs if desired.'
  ],
  ARRAY['vegetarian', 'gluten-free', 'budget-friendly', 'high-fiber', 'protein-rich'],
  '15 min',
  '30 min',
  4,
  'easy',
  'Mediterranean',
  '{"calories": 320, "protein": "18g", "carbs": "45g", "fiber": "12g", "fat": "8g"}'
),
(
  'Quinoa Buddha Bowl',
  'A colorful and nutritious bowl featuring quinoa, roasted vegetables, and a delicious tahini dressing.',
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
  12.00,
  ARRAY[
    '1 cup quinoa',
    '2 cups water',
    '1 sweet potato, cubed',
    '1 cup chickpeas, drained',
    '2 cups kale, chopped',
    '1 avocado, sliced',
    '2 tbsp tahini',
    '1 lemon, juiced',
    '2 tbsp olive oil',
    'Salt and pepper to taste'
  ],
  ARRAY[
    'Rinse quinoa and cook according to package instructions. Let cool.',
    'Preheat oven to 400°F. Toss sweet potato and chickpeas with olive oil, salt, and pepper.',
    'Roast vegetables for 20-25 minutes until tender and slightly crispy.',
    'Massage kale with a bit of olive oil and lemon juice.',
    'Assemble bowls: quinoa base, roasted vegetables, kale, and avocado.',
    'Whisk together tahini, lemon juice, and olive oil for dressing. Drizzle over bowls.'
  ],
  ARRAY['vegan', 'gluten-free', 'protein-rich', 'nutritious', 'colorful'],
  '20 min',
  '25 min',
  2,
  'medium',
  'Fusion',
  '{"calories": 450, "protein": "22g", "carbs": "65g", "fiber": "15g", "fat": "18g"}'
),
(
  'Chicken & Rice Bowl',
  'A simple yet satisfying bowl with tender chicken, fluffy rice, and fresh vegetables.',
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
  10.00,
  ARRAY[
    '1 chicken breast, sliced',
    '1 cup rice',
    '2 cups water',
    '1 cup broccoli florets',
    '2 tbsp soy sauce',
    '1 tbsp sesame oil',
    '2 cloves garlic, minced',
    '1 inch ginger, grated',
    'Green onions for garnish'
  ],
  ARRAY[
    'Cook rice according to package instructions.',
    'Season chicken with salt and pepper. Cook in a pan over medium heat until golden and cooked through.',
    'In the same pan, add broccoli and stir-fry for 2-3 minutes.',
    'Add garlic, ginger, soy sauce, and sesame oil. Cook for 1 minute.',
    'Serve chicken and vegetables over rice. Garnish with green onions.'
  ],
  ARRAY['high-protein', 'balanced', 'quick', 'asian-inspired'],
  '15 min',
  '20 min',
  3,
  'easy',
  'Asian',
  '{"calories": 380, "protein": "35g", "carbs": "45g", "fiber": "4g", "fat": "12g"}'
),
(
  'Lentil Curry',
  'A fragrant and spicy lentil curry that''s both budget-friendly and packed with flavor.',
  'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400',
  6.00,
  ARRAY[
    '1 cup red lentils',
    '1 onion, diced',
    '3 cloves garlic, minced',
    '1 inch ginger, grated',
    '2 tomatoes, chopped',
    '1 can coconut milk',
    '2 tbsp curry powder',
    '1 tsp turmeric',
    '1 tsp cumin',
    'Fresh cilantro for garnish'
  ],
  ARRAY[
    'Rinse lentils and set aside.',
    'Heat oil in a large pot. Add onion and cook until soft.',
    'Add garlic, ginger, and spices. Cook for 1 minute until fragrant.',
    'Add tomatoes and cook for 2-3 minutes until they break down.',
    'Add lentils, coconut milk, and 2 cups water. Bring to a boil.',
    'Reduce heat and simmer for 20-25 minutes until lentils are tender.',
    'Season with salt and garnish with fresh cilantro.'
  ],
  ARRAY['vegan', 'budget-friendly', 'spicy', 'protein-rich', 'indian'],
  '15 min',
  '25 min',
  4,
  'easy',
  'Indian',
  '{"calories": 280, "protein": "16g", "carbs": "38g", "fiber": "14g", "fat": "10g"}'
),
(
  'Greek Salad',
  'A fresh and vibrant Greek salad with crisp vegetables, olives, and feta cheese.',
  'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400',
  8.00,
  ARRAY[
    '2 cups mixed greens',
    '1 cucumber, sliced',
    '1 cup cherry tomatoes, halved',
    '1/2 red onion, thinly sliced',
    '1/2 cup kalamata olives',
    '1/2 cup feta cheese, crumbled',
    '2 tbsp olive oil',
    '1 tbsp red wine vinegar',
    '1 tsp dried oregano',
    'Salt and pepper to taste'
  ],
  ARRAY[
    'Wash and prepare all vegetables.',
    'In a large bowl, combine greens, cucumber, tomatoes, and onion.',
    'Add olives and feta cheese.',
    'In a small bowl, whisk together olive oil, vinegar, oregano, salt, and pepper.',
    'Pour dressing over salad and toss gently to combine.',
    'Serve immediately for the freshest taste.'
  ],
  ARRAY['vegetarian', 'fresh', 'mediterranean', 'quick', 'healthy'],
  '10 min',
  '0 min',
  2,
  'easy',
  'Mediterranean',
  '{"calories": 220, "protein": "8g", "carbs": "12g", "fiber": "6g", "fat": "18g"}'
),
(
  'Sweet Potato Tacos',
  'Delicious vegetarian tacos featuring roasted sweet potatoes and a creamy avocado sauce.',
  'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400',
  9.00,
  ARRAY[
    '2 sweet potatoes, cubed',
    '8 corn tortillas',
    '1 cup black beans, drained',
    '1 avocado',
    '1 lime, juiced',
    '2 tbsp olive oil',
    '1 tsp chili powder',
    '1 tsp cumin',
    'Fresh cilantro for garnish',
    'Hot sauce to taste'
  ],
  ARRAY[
    'Preheat oven to 400°F. Toss sweet potatoes with olive oil, chili powder, and cumin.',
    'Roast sweet potatoes for 20-25 minutes until tender and slightly crispy.',
    'Warm tortillas in a dry pan or microwave.',
    'Mash avocado with lime juice and salt to make a simple guacamole.',
    'Assemble tacos: tortilla, sweet potatoes, black beans, guacamole, and cilantro.',
    'Serve with hot sauce on the side.'
  ],
  ARRAY['vegetarian', 'mexican', 'colorful', 'gluten-free', 'budget-friendly'],
  '15 min',
  '25 min',
  3,
  'easy',
  'Mexican',
  '{"calories": 320, "protein": "12g", "carbs": "48g", "fiber": "10g", "fat": "14g"}'
);

-- Create a function to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers to automatically update updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_recipes_updated_at BEFORE UPDATE ON recipes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create a function to automatically create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.users (id, email)
  VALUES (new.id, new.email);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger to automatically create user profile
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO anon, authenticated;
