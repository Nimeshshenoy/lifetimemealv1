export interface MacroNutrients {
  protein: number;
  carbs: number;
  fat: number;
  calories: number;
  fiber: number;
}

export interface FoodItem extends MacroNutrients {
  id: string;
  name: string;
  // Macros are per 100g
}

export interface MealItem {
  foodItemId: string;
  quantity: number; // in grams
}

export interface Meal {
  name: string;
  items: MealItem[];
}

export interface DailyPlan {
  meals: Meal[];
}
