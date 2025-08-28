# Quick Setup Guide

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies
```bash
cd nourish-app
npm install
```

### 2. Set Up Supabase
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Get your project URL and anon key from Settings > API
3. Update `services/supabase.js` with your credentials:
   ```javascript
   const supabaseUrl = 'YOUR_SUPABASE_URL';
   const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY';
   ```

### 3. Set Up Database
1. Go to your Supabase project SQL Editor
2. Copy and paste the contents of `database/setup.sql`
3. Run the SQL script

### 4. Run the App
```bash
npm start
```

### 5. Test on Device
- Install Expo Go on your phone
- Scan the QR code
- Or press 'a' for Android emulator / 'i' for iOS simulator

## 🎯 What You'll See

- **Authentication Screen**: Sign up/login with email/password
- **Home Screen**: Welcome message and featured recipes
- **Recipes Screen**: Browse all recipes with search and filters
- **Recipe Details**: Complete recipe information
- **Favorites**: Save and manage your favorite recipes
- **Profile**: Set dietary preferences and manage account

## 🔧 Troubleshooting

### Common Issues:
1. **Metro bundler errors**: Try `npm start --clear`
2. **NativeWind not working**: Ensure `babel.config.js` has the nativewind plugin
3. **Supabase connection**: Check your URL and anon key in `services/supabase.js`

### Need Help?
- Check the [README.md](README.md) for detailed documentation
- Review [Expo docs](https://docs.expo.dev/)
- Check [Supabase docs](https://supabase.com/docs)

## 🎨 Design Features

The app features a cookbook-inspired design with:
- Warm red and cream color palette
- Rounded corners and subtle shadows
- Clean typography with serif display fonts
- Student-friendly, approachable interface

## 🚧 Next Steps

Once the basic app is running:
1. Add more recipes to the database
2. Implement image upload functionality
3. Add push notifications
4. Create meal planning features
5. Add social sharing capabilities

---

**Happy Cooking! 🍳✨**
