# Nourish - Recipe Discovery App

A cross-platform mobile recipe app built with React Native (Expo) and Supabase, designed to help students discover affordable, healthy meals while filtering based on dietary restrictions and food allergies.

## 🎨 Design Inspiration

The app's design is inspired by vintage cookbooks and rustic aesthetics, featuring:
- **Warm Color Palette**: Red, cream, and rustic browns inspired by traditional cookbook covers
- **Typography**: Mix of serif display fonts and clean sans-serif body text
- **Visual Style**: Handcrafted, artisanal feel with rounded corners and subtle shadows
- **Student-Friendly**: Clean, approachable interface perfect for busy students

## ✨ Features

### Core Functionality
- **Authentication**: Sign up/login with Supabase Auth (email + password)
- **Recipe Feed**: Browse recipes with filtering and search capabilities
- **Recipe Details**: Complete recipe information with ingredients, steps, and nutrition
- **Favorites**: Save and manage your favorite recipes
- **User Preferences**: Set dietary restrictions, allergens, and budget preferences
- **Responsive Design**: Clean, cute, student-friendly UI using nativewind

### Technical Features
- **Cross-Platform**: Works on both iOS and Android
- **Real-time Updates**: Live data synchronization with Supabase
- **Offline Support**: Basic offline functionality with local state management
- **Performance**: Optimized rendering and smooth navigation

## 🛠️ Tech Stack

### Frontend
- **React Native** - Cross-platform mobile development
- **Expo** - Development platform and build tools
- **nativewind** - Tailwind CSS for React Native
- **React Navigation** - Navigation and routing

### Backend
- **Supabase** - Backend-as-a-Service
- **PostgreSQL** - Database for recipes and user data
- **Supabase Auth** - Authentication and user management
- **Supabase Storage** - Image storage for recipe photos

## 📱 App Structure

```
/screens
├── HomeScreen.js          # Welcome screen with featured recipes
├── RecipesScreen.js       # Recipe browsing with search and filters
├── RecipeDetailsScreen.js # Detailed recipe view
├── FavoritesScreen.js     # User's saved recipes
├── ProfileScreen.js       # User profile and preferences
└── AuthScreen.js          # Authentication (sign in/up)

/components
├── RecipeCard.js          # Recipe display component
├── FilterBar.js           # Dietary and budget filters
└── IngredientList.js      # Recipe ingredients display

/services
└── supabase.js            # Supabase client and API functions

/navigation
└── AppNavigator.js        # Navigation structure

/contexts
└── AuthContext.js         # Authentication state management
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nourish-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new Supabase project at [supabase.com](https://supabase.com)
   - Get your project URL and anon key
   - Update `services/supabase.js` with your credentials

4. **Set up the database**
   ```sql
   -- Create users table
   CREATE TABLE users (
     id UUID REFERENCES auth.users(id) PRIMARY KEY,
     email TEXT UNIQUE NOT NULL,
     preferences JSONB DEFAULT '{}',
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Create recipes table
   CREATE TABLE recipes (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     title TEXT NOT NULL,
     image TEXT,
     cost_estimate DECIMAL(5,2) NOT NULL,
     ingredients TEXT[] NOT NULL,
     steps TEXT[] NOT NULL,
     tags TEXT[] DEFAULT '{}',
     prep_time TEXT,
     servings INTEGER DEFAULT 4,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Create favorites table
   CREATE TABLE favorites (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     user_id UUID REFERENCES users(id) ON DELETE CASCADE,
     recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     UNIQUE(user_id, recipe_id)
   );

   -- Enable Row Level Security
   ALTER TABLE users ENABLE ROW LEVEL SECURITY;
   ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;
   ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

   -- Create policies
   CREATE POLICY "Users can view own profile" ON users
     FOR SELECT USING (auth.uid() = id);

   CREATE POLICY "Users can update own profile" ON users
     FOR UPDATE USING (auth.uid() = id);

   CREATE POLICY "Recipes are viewable by everyone" ON recipes
     FOR SELECT USING (true);

   CREATE POLICY "Users can view own favorites" ON favorites
     FOR SELECT USING (auth.uid() = user_id);

   CREATE POLICY "Users can manage own favorites" ON favorites
     FOR ALL USING (auth.uid() = user_id);
   ```

5. **Add sample recipe data**
   ```sql
   INSERT INTO recipes (title, image, cost_estimate, ingredients, steps, tags, prep_time, servings) VALUES
   ('Cozy Vegetable Stew', 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400', 8.00, 
    ARRAY['2 tbsp olive oil', '1 onion, diced', '3 cloves garlic, minced', '2 carrots, chopped', '2 celery stalks, chopped', '1 cup lentils', '4 cups vegetable broth', '1 tsp cumin', '1 tsp paprika', 'Salt and pepper to taste'],
    ARRAY['Heat olive oil in a large pot over medium heat. Add diced onion and cook until translucent, about 5 minutes.', 'Add minced garlic and cook for 1 minute until fragrant.', 'Add chopped carrots and celery, cook for 3-4 minutes until slightly softened.', 'Rinse lentils and add to the pot along with vegetable broth, cumin, and paprika.', 'Bring to a boil, then reduce heat and simmer for 25-30 minutes until lentils are tender.', 'Season with salt and pepper to taste. Serve hot with fresh herbs if desired.'],
    ARRAY['vegetarian', 'gluten-free', 'budget-friendly'], '30 min', 4);
   ```

6. **Run the app**
   ```bash
   npm start
   ```

7. **Test on device**
   - Install Expo Go on your mobile device
   - Scan the QR code from the terminal
   - Or press 'a' for Android emulator or 'i' for iOS simulator

## 🎯 Key Features Implementation

### Authentication Flow
- Email/password sign up and sign in
- Automatic session management
- Protected routes for authenticated users

### Recipe Management
- Browse recipes with search functionality
- Filter by dietary restrictions, allergens, and budget
- Save recipes to favorites
- View detailed recipe information

### User Preferences
- Set dietary restrictions (vegan, vegetarian, gluten-free, etc.)
- Specify allergens to avoid
- Set budget constraints
- Toggle notification preferences

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Tailwind Configuration
The app uses a custom Tailwind configuration with cookbook-inspired colors:
- Primary: Red tones (#ef4444)
- Accent: Warm orange tones (#f59e0b)
- Neutral: Gray scale
- Cream: Warm background (#fef7e0)
- Rustic: Brown tones (#8b4513)

## 📱 Screenshots

The app features:
- **Home Screen**: Welcome message, quick actions, and featured recipes
- **Recipes Screen**: Search, filters, and recipe grid
- **Recipe Details**: Complete recipe information with serving adjustments
- **Favorites**: Saved recipes with easy management
- **Profile**: User preferences and settings

## 🚧 Development Status

- ✅ Authentication system
- ✅ Recipe browsing and search
- ✅ Recipe details with ingredients and steps
- ✅ Favorites management
- ✅ User preferences and filters
- ✅ Responsive UI with nativewind
- ✅ Navigation structure
- 🔄 Supabase integration (needs credentials)
- 🔄 Image upload functionality
- 🔄 Offline support
- 🔄 Push notifications

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from vintage cookbooks and rustic aesthetics
- Supabase for the excellent backend-as-a-service platform
- Expo team for the amazing React Native development platform
- React Navigation for robust navigation solutions
- NativeWind for bringing Tailwind CSS to React Native

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the [Expo documentation](https://docs.expo.dev/)
- Review the [Supabase documentation](https://supabase.com/docs)

---

**Happy Cooking! 🍳✨**
