import React from 'react';
import { Heart, Clock, Users, ChefHat } from 'lucide-react';
import { Recipe } from '../types/Recipe';

interface RecipeCardProps {
  recipe: Recipe;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onViewDetails: () => void;
}

export function RecipeCard({ recipe, isFavorite, onToggleFavorite, onViewDetails }: RecipeCardProps) {
  const stripHtml = (html: string) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  return (
    <div className="recipe-card">
      <div className="recipe-image-container">
        <img 
          src={recipe.image || '/placeholder-recipe.jpg'} 
          alt={recipe.title}
          className="recipe-image"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/placeholder-recipe.jpg';
          }}
        />
        <button
          onClick={onToggleFavorite}
          className={`favorite-button ${isFavorite ? 'active' : ''}`}
        >
          <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="recipe-content">
        <h3 className="recipe-title">{recipe.title}</h3>
        
        <div className="recipe-meta">
          <div className="meta-item">
            <Clock size={16} />
            <span>{recipe.readyInMinutes || 'N/A'} min</span>
          </div>
          <div className="meta-item">
            <Users size={16} />
            <span>{recipe.servings || 'N/A'} servings</span>
          </div>
          {recipe.healthScore && (
            <div className="meta-item">
              <ChefHat size={16} />
              <span>{recipe.healthScore}/100</span>
            </div>
          )}
        </div>

        {recipe.summary && (
          <p className="recipe-summary">
            {stripHtml(recipe.summary).slice(0, 120)}...
          </p>
        )}

        {recipe.diets && recipe.diets.length > 0 && (
          <div className="recipe-tags">
            {recipe.diets.slice(0, 3).map((diet, index) => (
              <span key={index} className="tag">{diet}</span>
            ))}
          </div>
        )}

        <button onClick={onViewDetails} className="view-details-button">
          View Details
        </button>
      </div>
    </div>
  );
}
