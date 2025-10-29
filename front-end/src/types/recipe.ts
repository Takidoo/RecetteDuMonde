export type RecipeType = 'entrée' | 'plat' | 'dessert';
export type DietType = 'végétarien' | 'végétalien' | 'sans gluten' | 'sans lactose';

export interface Recipe {
  id: string;
  name: string;
  description: string;
  region: string;
  type: RecipeType;
  diets: DietType[];
  ingredients: string[];
  instructions: string[];
  prepTime: number;
  cookTime: number;
  servings: number;
  image: string;
  author?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  favoriteRecipes: string[];
}
