import React from 'react';
import { Recipe } from '../types/Recipe';
import { RecipeCard } from './RecipeCard';

interface RecipeListProps {
  recipes: Recipe[];
  favorites: Recipe[];
  onToggleFavorite: (recipe: Recipe) => void;
  onViewDetails: (recipe: Recipe) => void;
  loading?: boolean;
}

export function RecipeList({ recipes, favorites, onToggleFavorite, onViewDetails, loading }: RecipeListProps) {
  const isFavorite = (recipeId: number) => favorites.some(fav => fav.id === recipeId);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading recipes...</p>
      </div>
    );
  }

  if (recipes.length === 0) {
    return (
      <div className="empty-state">
        <p>No recipes found. Try adjusting your search query.</p>
      </div>
    );
  }

  return (
    <div className="recipe-grid">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          isFavorite={isFavorite(recipe.id)}
          onToggleFavorite={() => onToggleFavorite(recipe)}
          onViewDetails={() => onViewDetails(recipe)}
        />
      ))}
    </div>
  );
}
