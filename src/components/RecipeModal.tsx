import React from 'react';
import { X, Clock, Users, Heart, ChefHat } from 'lucide-react';
import { Recipe } from '../types/Recipe';

interface RecipeModalProps {
  recipe: Recipe | null;
  isOpen: boolean;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function RecipeModal({ recipe, isOpen, onClose, isFavorite, onToggleFavorite }: RecipeModalProps) {
  if (!isOpen || !recipe) return null;

  const stripHtml = (html: string) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <div className="modal-header">
          <h2>{recipe.title}</h2>
          <div className="modal-actions">
            <button
              onClick={onToggleFavorite}
              className={`favorite-button ${isFavorite ? 'active' : ''}`}
            >
              <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
            <button onClick={onClose} className="close-button">
              <X size={24} />
            </button>
          </div>
        </div>

        <div className="modal-body">
          <div className="recipe-image-section">
            <img 
              src={recipe.image || '/placeholder-recipe.jpg'} 
              alt={recipe.title}
              className="modal-recipe-image"
            />
            
            <div className="recipe-stats">
              <div className="stat-item">
                <Clock size={20} />
                <span>{recipe.readyInMinutes || 'N/A'} minutes</span>
              </div>
              <div className="stat-item">
                <Users size={20} />
                <span>{recipe.servings || 'N/A'} servings</span>
              </div>
              {recipe.healthScore && (
                <div className="stat-item">
                  <ChefHat size={20} />
                  <span>Health Score: {recipe.healthScore}/100</span>
                </div>
              )}
            </div>
          </div>

          <div className="recipe-details">
            {recipe.summary && (
              <div className="section">
                <h3>Description</h3>
                <p>{stripHtml(recipe.summary)}</p>
              </div>
            )}

            {recipe.extendedIngredients && recipe.extendedIngredients.length > 0 && (
              <div className="section">
                <h3>Ingredients</h3>
                <ul className="ingredients-list">
                  {recipe.extendedIngredients.map((ingredient, index) => (
                    <li key={index} className="ingredient-item">
                      <span className="ingredient-amount">
                        {ingredient.amount} {ingredient.unit}
                      </span>
                      <span className="ingredient-name">{ingredient.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {recipe.instructions && (
              <div className="section">
                <h3>Instructions</h3>
                <div className="instructions">
                  {stripHtml(recipe.instructions)}
                </div>
              </div>
            )}

            {(recipe.diets && recipe.diets.length > 0) || (recipe.cuisines && recipe.cuisines.length > 0) && (
              <div className="section">
                <h3>Tags</h3>
                <div className="tags-container">
                  {recipe.diets?.map((diet, index) => (
                    <span key={`diet-${index}`} className="tag diet-tag">{diet}</span>
                  ))}
                  {recipe.cuisines?.map((cuisine, index) => (
                    <span key={`cuisine-${index}`} className="tag cuisine-tag">{cuisine}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
