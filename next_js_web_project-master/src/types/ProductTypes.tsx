export interface Recipe {
  id: string;
  title: string;
  image_url: string;
}

export interface Ingredient {
  quantity: number | null;
  unit: string;
  description: string;
}

export interface RecipeDetails extends Recipe {
  publisher: string;
  source_url: string;
  cooking_time: number;
  servings: number;
  ingredients: Ingredient[];
}
