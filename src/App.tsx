import React, { useState, useEffect } from 'react';
import { SearchBar } from './components/SearchBar';
import { RecipeList } from './components/RecipeList';
import { RecipeModal } from './components/RecipeModal';
import { useFavorites } from './hooks/useFavorites';
import { SpoonacularApi } from './services/spoonacularApi';
import { Recipe } from './types/Recipe';
import './App.css';

function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    // Загружаем случайные рецепты при первом запуске
    loadRandomRecipes();
  }, []);

  const loadRandomRecipes = async () => {
    setLoading(true);
    try {
      const response = await SpoonacularApi.getRandomRecipes(12);
      setRecipes(response.recipes);
    } catch (error) {
      console.error('Failed to load random recipes:', error);
      // Fallback data for demo purposes
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: string, diet?: string, cuisine?: string) => {
    setLoading(true);
    setShowFavorites(false);
    setHasSearched(true);
    
    try {
      const response = await SpoonacularApi.searchRecipes(query, 12, diet, cuisine);
      setRecipes(response.results);
    } catch (error) {
      console.error('Search failed:', error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (recipe: Recipe) => {
    try {
      const detailedRecipe = await SpoonacularApi.getRecipeDetails(recipe.id);
      setSelectedRecipe(detailedRecipe);
      setIsModalOpen(true);
    } catch (error) {
      console.error('Failed to load recipe details:', error);
      setSelectedRecipe(recipe);
      setIsModalOpen(true);
    }
  };

  const displayedRecipes = showFavorites ? favorites : recipes;
  const displayedTitle = showFavorites 
    ? 'Favorite Recipes' 
    : hasSearched 
      ? 'Search Results' 
      : 'Recommended Recipes';

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1 className="app-title">🍳 Recipe Finder</h1>
          <p className="app-subtitle">Find the perfect recipe for any occasion</p>
          
          <SearchBar onSearch={handleSearch} loading={loading} />
          
          <div className="header-actions">
            <button 
              className={`toggle-button ${!showFavorites ? 'active' : ''}`}
              onClick={() => setShowFavorites(false)}
            >
              All Recipes ({recipes.length})
            </button>
            <button 
              className={`toggle-button ${showFavorites ? 'active' : ''}`}
              onClick={() => setShowFavorites(true)}
            >
              Favorites ({favorites.length})
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          <h2 className="section-title">{displayedTitle}</h2>
          
          <RecipeList
            recipes={displayedRecipes}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onViewDetails={handleViewDetails}
            loading={loading}
          />
        </div>
      </main>

      <RecipeModal
        recipe={selectedRecipe}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        isFavorite={selectedRecipe ? isFavorite(selectedRecipe.id) : false}
        onToggleFavorite={() => selectedRecipe && toggleFavorite(selectedRecipe)}
      />
    </div>
  );
}

export default App;
