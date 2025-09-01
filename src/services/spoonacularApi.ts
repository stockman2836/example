import { Recipe, SearchResponse } from '../types/Recipe';

const API_KEY = '7fb11513a9574cb78426e8863d0145c7';
const DEMO_RECIPES: Recipe[] = [
  {
    id: 1,
    title: "Spaghetti Carbonara",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop",
    imageType: "jpg",
    readyInMinutes: 30,
    servings: 4,
    summary: "Classic Italian pasta dish with bacon, eggs and parmesan cheese.",
    cuisines: ["italian"],
    diets: [],
    healthScore: 85
  },
  {
    id: 2,
    title: "Chicken Caesar Salad",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop",
    imageType: "jpg",
    readyInMinutes: 20,
    servings: 2,
    summary: "Fresh salad with grilled chicken, croutons and Caesar dressing.",
    cuisines: ["american"],
    diets: [],
    healthScore: 75
  },
  {
    id: 3,
    title: "Vegetable Stew",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop",
    imageType: "jpg",
    readyInMinutes: 45,
    servings: 6,
    summary: "Healthy and hearty dish made with seasonal vegetables and herbs.",
    cuisines: ["mediterranean"],
    diets: ["vegetarian", "vegan"],
    healthScore: 95
  }
];
const BASE_URL = 'https://api.spoonacular.com/recipes';

export class SpoonacularApi {
  private static async request<T>(endpoint: string, params: Record<string, string | number> = {}): Promise<T> {
    const url = new URL(`${BASE_URL}${endpoint}`);
    url.searchParams.append('apiKey', API_KEY);
    
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, value.toString());
    });

    try {
      const response = await fetch(url.toString());
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  static async searchRecipes(query: string, number: number = 12, diet?: string, cuisine?: string): Promise<SearchResponse> {
    const params: Record<string, string | number> = {
      query,
      number,
      addRecipeInformation: 'true',
      fillIngredients: 'true'
    };

    if (diet) params.diet = diet;
    if (cuisine) params.cuisine = cuisine;

    try {
      return await this.request<SearchResponse>('/complexSearch', params);
    } catch (error) {
      console.log('Using demo data due to API error');
      let filteredRecipes = DEMO_RECIPES.filter(recipe => 
        recipe.title.toLowerCase().includes(query.toLowerCase())
      );
      
      if (diet && filteredRecipes.length > 0) {
        filteredRecipes = filteredRecipes.filter(recipe => 
          recipe.diets?.includes(diet)
        );
      }
      
      if (cuisine && filteredRecipes.length > 0) {
        filteredRecipes = filteredRecipes.filter(recipe => 
          recipe.cuisines?.includes(cuisine)
        );
      }
      
      return {
        results: filteredRecipes.length > 0 ? filteredRecipes : DEMO_RECIPES,
        offset: 0,
        number: filteredRecipes.length || DEMO_RECIPES.length,
        totalResults: filteredRecipes.length || DEMO_RECIPES.length
      };
    }
  }

  static async getRecipeDetails(id: number): Promise<Recipe> {
    try {
      return await this.request<Recipe>(`/${id}/information`);
    } catch (error) {

      const demoRecipe = DEMO_RECIPES.find(recipe => recipe.id === id);
      if (demoRecipe) {
        return {
          ...demoRecipe,
          instructions: "Detailed cooking instructions will be available when connected to API.",
          extendedIngredients: [
            {
              id: 1,
              aisle: "Produce",
              image: "ingredient.jpg",
              name: "main ingredients",
              amount: 1,
              unit: "serving",
              original: "main ingredients according to recipe"
            }
          ]
        };
      }
      throw error;
    }
  }

  static async getRandomRecipes(number: number = 6): Promise<{ recipes: Recipe[] }> {
    try {
      return await this.request<{ recipes: Recipe[] }>('/random', { number });
    } catch (error) {

      return { recipes: DEMO_RECIPES };
    }
  }
}
