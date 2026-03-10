export interface Ingredient {
  name: string;
  amount?: string;
  category: IngredientCategory;
}

export type IngredientCategory =
  | 'Spirits'
  | 'Liqueurs'
  | 'Mixers'
  | 'Juices'
  | 'Syrups'
  | 'Fruits'
  | 'Herbs'
  | 'Garnishes';

export type Difficulty = 'Easy' | 'Medium' | 'Advanced';

export interface Drink {
  id: string;
  name: string;
  description: string;
  ingredients: Ingredient[];
  instructions: string[];
  glass: string;
  prepTime: string;
  difficulty: Difficulty;
  garnish: string;
  tips?: string;
  categories: string[];
  color: string;
}

export interface DrinkMatch {
  drink: Drink;
  missing: string[];
}
