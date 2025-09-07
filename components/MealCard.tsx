import React, { useState } from 'react';
import { Meal, FoodItem, MealItem, MacroNutrients } from '../types';
import { PlusIcon, TrashIcon } from './icons';

interface MealCardProps {
    meal: Meal;
    foodDatabase: FoodItem[];
    updateMeal: (updatedItems: MealItem[]) => void;
    deleteMeal: () => void;
}

const calculateMacros = (items: MealItem[], foodDatabase: FoodItem[]): MacroNutrients => {
    return items.reduce((acc, item) => {
        const food = foodDatabase.find(f => f.id === item.foodItemId);
        if (!food) return acc;
        const multiplier = item.quantity / 100;
        return {
            protein: acc.protein + food.protein * multiplier,
            carbs: acc.carbs + food.carbs * multiplier,
            fat: acc.fat + food.fat * multiplier,
            calories: acc.calories + food.calories * multiplier,
            fiber: acc.fiber + food.fiber * multiplier,
        };
    }, { protein: 0, carbs: 0, fat: 0, calories: 0, fiber: 0 });
};

const MealCard: React.FC<MealCardProps> = ({ meal, foodDatabase, updateMeal, deleteMeal }) => {
    const [newItemId, setNewItemId] = useState<string>(foodDatabase[0]?.id || '');

    const handleAddItem = () => {
        if (!newItemId) return;
        const updatedItems = [...meal.items, { foodItemId: newItemId, quantity: 100 }];
        updateMeal(updatedItems);
    };

    const handleUpdateItemQuantity = (index: number, quantity: number) => {
        const updatedItems = meal.items.map((item, i) => i === index ? { ...item, quantity } : item);
        updateMeal(updatedItems);
    };

    const handleRemoveItem = (index: number) => {
        const updatedItems = meal.items.filter((_, i) => i !== index);
        updateMeal(updatedItems);
    };
    
    const mealTotals = calculateMacros(meal.items, foodDatabase);

    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg mb-6">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">{meal.name}</h3>
                <div className="flex items-center space-x-2">
                    <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">{Math.round(mealTotals.calories)} kcal</span>
                     <button onClick={deleteMeal} className="text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-500 transition-colors">
                        <TrashIcon className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <div className="space-y-4">
                {meal.items.map((item, index) => {
                    const food = foodDatabase.find(f => f.id === item.foodItemId);
                    if (!food) return null;
                    const itemMacros = calculateMacros([item], foodDatabase);

                    return (
                        <div key={index} className="grid grid-cols-12 gap-x-4 items-center">
                            <span className="col-span-3 font-medium text-gray-700 dark:text-gray-200 truncate">{food.name}</span>
                            <div className="col-span-2">
                                <input
                                    type="number"
                                    value={item.quantity}
                                    onChange={(e) => handleUpdateItemQuantity(index, Number(e.target.value))}
                                    className="w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md text-center focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 dark:text-gray-100"
                                />
                                <span className="text-xs text-gray-400 dark:text-gray-500 ml-1">g</span>
                            </div>
                            <div className="col-span-6 grid grid-cols-5 text-center text-sm text-gray-500 dark:text-gray-400">
                                <span>{Math.round(itemMacros.calories)}</span>
                                <span className="text-sky-600 dark:text-sky-500">{Math.round(itemMacros.protein)}</span>
                                <span className="text-rose-600 dark:text-rose-500">{Math.round(itemMacros.carbs)}</span>
                                <span className="text-amber-600 dark:text-amber-500">{Math.round(itemMacros.fat)}</span>
                                <span className="text-green-600 dark:text-green-500">{Math.round(itemMacros.fiber)}</span>
                            </div>
                            <div className="col-span-1 text-right">
                                <button onClick={() => handleRemoveItem(index)} className="text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-500 transition-colors">
                                    <TrashIcon className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center gap-4">
                <select 
                    value={newItemId}
                    onChange={(e) => setNewItemId(e.target.value)}
                    className="flex-grow block w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900 dark:text-gray-100"
                >
                    {foodDatabase.map(food => <option key={food.id} value={food.id}>{food.name}</option>)}
                </select>
                <button onClick={handleAddItem} className="bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105">
                    <PlusIcon className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

export default MealCard;
