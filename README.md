# Recipe Finder

A modern React application for discovering recipes using the Spoonacular API.

## Features

- Search recipes by name and ingredients
- Filter by diet type (vegetarian, vegan, keto, etc.)
- Filter by cuisine (Italian, Mexican, Chinese, etc.)
- Save favorite recipes to local storage
- View detailed recipe information with ingredients and instructions
- Responsive design for all devices

## Technologies

- **React 18** with **TypeScript**
- **Vite** for fast development and building
- **Spoonacular API** for recipe data
- **Lucide React** for icons
- **CSS3** with modern styling

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn
- Spoonacular API key (free tier available)

## Installation & Setup

1. Clone the repository or navigate to project directory

2. Install dependencies:
   ```bash
   npm install
   ```

3. Get your API key:
   - Sign up at [Spoonacular API](https://spoonacular.com/food-api)
   - Get your free API key (150 requests/day)
   - Replace the API key in `src/services/spoonacularApi.ts`

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and go to the provided localhost URL

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## API Configuration

Replace the API key in `src/services/spoonacularApi.ts`:

```typescript
const API_KEY = 'YOUR_SPOONACULAR_API_KEY_HERE';
```