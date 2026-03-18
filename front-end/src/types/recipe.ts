export type RecipeType = 'Entrée' | 'Plat' | 'Dessert';
export type DietType = 'Végétarien' | 'Végétalien' | 'Sans Gluten' | 'Sans Lactose';

export interface Recipe {
    id: number;
    name: string;
    description: string | null;
    course: string;
    ingredients: string[];
    instructions: string[];
    prepTime: number;
    serving: number;
    image: string;
    countryId: number;
    dietId: number;
    authorId: number;
    likesCount: number;
    country: {
        id: number;
        name: string;
    };
    diet: {
        id: number;
        name: string;
    };
    author: {
        username: string;
    };
}

export interface User {
  id: string;
  name: string;
  email: string;
  favoriteRecipes: string[];
}
