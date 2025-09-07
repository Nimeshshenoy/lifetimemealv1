import { FoodItem, DailyPlan } from './types';

// Data based on user's provided list, with nutritional info per 100g, including fiber
export const INITIAL_FOOD_DATABASE: FoodItem[] = [
  { id: '1', name: 'Almonds (raw)', protein: 21.2, carbs: 21.7, fat: 49.4, calories: 575, fiber: 12.5 },
  { id: '2', name: 'Apple (raw)', protein: 0.3, carbs: 13.8, fat: 0.2, calories: 52, fiber: 2.4 },
  { id: '3', name: 'Bajra (pearl millet, cooked)', protein: 3.8, carbs: 23.7, fat: 1.1, calories: 119, fiber: 2.3 },
  { id: '4', name: 'Banana (raw)', protein: 1.1, carbs: 22.8, fat: 0.3, calories: 89, fiber: 2.6 },
  { id: '5', name: 'Beetroot (raw)', protein: 1.6, carbs: 9.6, fat: 0.2, calories: 43, fiber: 2.8 },
  { id: '6', name: 'Bell pepper (capsicum)', protein: 1.0, carbs: 6.0, fat: 0.3, calories: 31, fiber: 2.1 },
  { id: '7', name: 'Besan (gram flour)', protein: 22.4, carbs: 57.8, fat: 6.7, calories: 387, fiber: 10.8 },
  { id: '8', name: 'Bhindi (Okra, cooked)', protein: 1.9, carbs: 7.5, fat: 0.2, calories: 33, fiber: 3.2 },
  { id: '9', name: 'Black chana (cooked)', protein: 8.9, carbs: 27.4, fat: 2.6, calories: 164, fiber: 7.6 },
  { id: '10', name: 'Brinjal (Eggplant, cooked)', protein: 0.8, carbs: 8.7, fat: 0.2, calories: 35, fiber: 3.0 },
  { id: '11', name: 'Broccoli (cooked)', protein: 2.4, carbs: 7.2, fat: 0.4, calories: 35, fiber: 2.6 },
  { id: '12', name: 'Brown rice (cooked)', protein: 2.6, carbs: 23.0, fat: 0.9, calories: 111, fiber: 1.8 },
  { id: '13', name: 'Cabbage (raw)', protein: 1.3, carbs: 5.8, fat: 0.1, calories: 25, fiber: 2.5 },
  { id: '14', name: 'Carrot (raw)', protein: 0.9, carbs: 9.6, fat: 0.2, calories: 41, fiber: 2.8 },
  { id: '15', name: 'Cauliflower (cooked)', protein: 1.8, carbs: 4.1, fat: 0.5, calories: 23, fiber: 2.0 },
  { id: '16', name: 'Chia seeds', protein: 16.5, carbs: 42.1, fat: 30.7, calories: 486, fiber: 34.4 },
  { id: '17', name: 'Chicken breast (boiled)', protein: 31.0, carbs: 0.0, fat: 3.6, calories: 165, fiber: 0.0 },
  { id: '18', name: 'Chickpeas (cooked)', protein: 8.9, carbs: 27.4, fat: 2.6, calories: 164, fiber: 7.6 },
  { id: '19', name: 'Coconut (fresh, grated)', protein: 3.3, carbs: 15.2, fat: 33.5, calories: 354, fiber: 9.0 },
  { id: '20', name: 'Cucumber (raw)', protein: 0.7, carbs: 3.6, fat: 0.1, calories: 15, fiber: 0.5 },
  { id: '21', name: 'Curd buttermilk (chaas)', protein: 0.9, carbs: 1.2, fat: 1.1, calories: 16, fiber: 0.0 },
  { id: '22', name: 'Egg (whole, cooked)', protein: 12.6, carbs: 1.1, fat: 10.6, calories: 155, fiber: 0.0 },
  { id: '23', name: 'Flaxseed (whole)', protein: 18.3, carbs: 28.9, fat: 42.2, calories: 534, fiber: 27.3 },
  { id: '24', name: 'Green beans (cooked)', protein: 1.9, carbs: 7.9, fat: 0.3, calories: 35, fiber: 3.2 },
  { id: '25', name: 'Green peas (cooked)', protein: 5.4, carbs: 15.6, fat: 0.4, calories: 84, fiber: 5.5 },
  { id: '26', name: 'Guava (raw)', protein: 2.6, carbs: 14.3, fat: 1.0, calories: 68, fiber: 5.4 },
  { id: '27', name: 'Jaggery (gur)', protein: 0.4, carbs: 95.0, fat: 0.1, calories: 383, fiber: 0.0 },
  { id: '28', name: 'Jowar (sorghum, cooked)', protein: 3.0, carbs: 24.0, fat: 1.0, calories: 110, fiber: 2.0 },
  { id: '29', name: 'Makhana (foxnuts, roasted)', protein: 9.7, carbs: 76.9, fat: 0.1, calories: 347, fiber: 14.5 },
  { id: '30', name: 'Mango (raw)', protein: 0.8, carbs: 15.0, fat: 0.4, calories: 60, fiber: 1.6 },
  { id: '31', name: 'Methi (fenugreek leaves)', protein: 4.4, carbs: 6.0, fat: 0.9, calories: 49, fiber: 1.1 },
  { id: '32', name: 'Milk (whole)', protein: 3.3, carbs: 4.8, fat: 3.3, calories: 61, fiber: 0.0 },
  { id: '33', name: 'Moong dal (cooked)', protein: 7.0, carbs: 19.5, fat: 0.4, calories: 105, fiber: 7.6 },
  { id: '34', name: 'Mushroom (button, cooked)', protein: 3.3, carbs: 4.3, fat: 0.4, calories: 28, fiber: 1.0 },
  { id: '35', name: 'Oats (dry)', protein: 16.9, carbs: 66.3, fat: 6.9, calories: 389, fiber: 10.6 },
  { id: '36', name: 'Olive oil (extra virgin)', protein: 0.0, carbs: 0.0, fat: 100.0, calories: 884, fiber: 0.0 },
  { id: '37', name: 'Orange (raw)', protein: 0.9, carbs: 11.8, fat: 0.1, calories: 47, fiber: 2.4 },
  { id: '38', name: 'Paneer (cottage cheese)', protein: 18.3, carbs: 4.5, fat: 20.8, calories: 265, fiber: 0.0 },
  { id: '39', name: 'Papaya (raw)', protein: 0.5, carbs: 10.8, fat: 0.3, calories: 43, fiber: 1.7 },
  { id: '40', name: 'Peanuts (roasted)', protein: 25.8, carbs: 16.1, fat: 49.2, calories: 567, fiber: 8.5 },
  { id: '41', name: 'Pomegranate (arils)', protein: 1.7, carbs: 18.7, fat: 1.2, calories: 83, fiber: 4.0 },
  { id: '42', name: 'Potato (boiled)', protein: 1.9, carbs: 20.1, fat: 0.1, calories: 87, fiber: 1.8 },
  { id: '43', name: 'Pumpkin (cooked)', protein: 0.7, carbs: 4.9, fat: 0.1, calories: 20, fiber: 1.1 },
  { id: '44', name: 'Ragi (finger millet) cooked', protein: 3.6, carbs: 25.4, fat: 1.5, calories: 120, fiber: 3.6 },
  { id: '45', name: 'Rajma (kidney beans cooked)', protein: 8.7, carbs: 22.8, fat: 0.5, calories: 127, fiber: 6.4 },
  { id: '46', name: 'Red Lobia (cooked)', protein: 8.0, carbs: 21.0, fat: 0.5, calories: 121, fiber: 6.5 },
  { id: '47', name: 'Salmon (cooked)', protein: 25.4, carbs: 0.0, fat: 15.0, calories: 232, fiber: 0.0 },
  { id: '48', name: 'Sattu (roasted gram powder)', protein: 20.6, carbs: 65.2, fat: 5.2, calories: 406, fiber: 10.0 },
  { id: '49', name: 'Sooji / Semolina (cooked)', protein: 2.5, carbs: 18.0, fat: 0.2, calories: 88, fiber: 0.9 },
  { id: '50', name: 'Soya chunks (dry)', protein: 52.0, carbs: 33.0, fat: 1.0, calories: 345, fiber: 13.0 },
  { id: '51', name: 'Sprouted moong (raw)', protein: 3.0, carbs: 5.9, fat: 0.2, calories: 30, fiber: 1.8 },
  { id: '52', name: 'Sweet potato (boiled)', protein: 1.4, carbs: 17.7, fat: 0.1, calories: 76, fiber: 2.5 },
  { id: '53', name: 'Til (Sesame seeds)', protein: 17.7, carbs: 23.5, fat: 49.7, calories: 573, fiber: 11.8 },
  { id: '54', name: 'Tomato (raw)', protein: 0.9, carbs: 3.9, fat: 0.2, calories: 18, fiber: 1.2 },
  { id: '55', name: 'Toor dal (cooked)', protein: 6.9, carbs: 21.8, fat: 0.5, calories: 116, fiber: 8.2 },
  { id: '56', name: 'Urad dal (cooked)', protein: 7.9, carbs: 20.0, fat: 0.5, calories: 116, fiber: 7.9 },
  { id: '57', name: 'Walnuts (raw)', protein: 15.2, carbs: 13.7, fat: 65.2, calories: 654, fiber: 6.7 },
  { id: '58', name: 'Wheat chapati (1 medium)', protein: 11.0, carbs: 48.0, fat: 12.0, calories: 340, fiber: 6.0 },
  { id: '59', name: 'Whey protein', protein: 80.0, carbs: 7.0, fat: 5.0, calories: 393, fiber: 0.0 },
  { id: '60', name: 'White rice (cooked)', protein: 2.7, carbs: 28.2, fat: 0.3, calories: 130, fiber: 0.4 },
  { id: '61', name: 'Whole wheat flour (atta)', protein: 13.2, carbs: 72.0, fat: 2.5, calories: 364, fiber: 12.2 },
  { id: '62', name: 'Yogurt (plain)', protein: 10.0, carbs: 3.6, fat: 5.0, calories: 97, fiber: 0.0 },
];

// Data from the 'Meal Plan' sheet, updated to use new food IDs
export const INITIAL_DAILY_PLAN: DailyPlan = {
  meals: [
    {
      name: 'Breakfast',
      items: [
        { foodItemId: '35', quantity: 50 }, // Oats (dry)
        { foodItemId: '59', quantity: 30 }, // Whey protein
        { foodItemId: '1', quantity: 15 }, // Almonds (raw)
      ],
    },
    {
      name: 'Lunch',
      items: [
        { foodItemId: '17', quantity: 150 }, // Chicken breast (boiled)
        { foodItemId: '12', quantity: 100 }, // Brown rice (cooked)
        { foodItemId: '11', quantity: 100 }, // Broccoli (cooked)
        { foodItemId: '36', quantity: 5 }, // Olive oil
      ],
    },
    {
      name: 'Snack',
      items: [
        { foodItemId: '62', quantity: 150 }, // Yogurt (plain)
        { foodItemId: '4', quantity: 100 }, // Banana (raw)
      ],
    },
    {
      name: 'Dinner',
      items: [
        { foodItemId: '47', quantity: 150 }, // Salmon (cooked)
        { foodItemId: '52', quantity: 200 }, // Sweet potato (boiled)
        { foodItemId: '24', quantity: 100 }, // Green beans (cooked)
      ],
    },
  ],
};
