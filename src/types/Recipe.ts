export interface Recipe {
  id: number;
  title: string;
  image: string;
  imageType: string;
  readyInMinutes: number;
  servings: number;
  summary?: string;
  instructions?: string;
  extendedIngredients?: Ingredient[];
  cuisines?: string[];
  dishTypes?: string[];
  diets?: string[];
  healthScore?: number;
  spoonacularScore?: number;
}

export interface Ingredient {
  id: number;
  aisle: string;
  image: string;
  name: string;
  amount: number;
  unit: string;
  original: string;
}

export interface SearchResponse {
  results: Recipe[];
  offset: number;
  number: number;
  totalResults: number;
}
