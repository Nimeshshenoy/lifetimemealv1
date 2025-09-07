import React, { useState, useMemo, useEffect } from 'react';
import { DailyPlan, FoodItem, MacroNutrients, Meal, MealItem } from './types';
import { INITIAL_DAILY_PLAN, INITIAL_FOOD_DATABASE } from './constants';
import DailySummary from './components/DailySummary';
import MealCard from './components/MealCard';
import FoodDatabaseModal from './components/FoodDatabaseModal';
import { BookOpenIcon, PlusIcon, SunIcon, MoonIcon } from './components/icons';

const App: React.FC = () => {
    const [dailyPlan, setDailyPlan] = useState<DailyPlan>(INITIAL_DAILY_PLAN);
    const [foodDatabase, setFoodDatabase] = useState<FoodItem[]>(INITIAL_FOOD_DATABASE);
    const [targets, setTargets] = useState<MacroNutrients>({ calories: 2500, protein: 180, carbs: 250, fat: 80, fiber: 30 });
    const [isDbModalOpen, setIsDbModalOpen] = useState(false);
    const [newMealName, setNewMealName] = useState('');
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const savedMode = localStorage.getItem('darkMode');
        if (savedMode !== null) {
            return JSON.parse(savedMode);
        }
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    });

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    }, [isDarkMode]);

    const dailyTotals = useMemo<MacroNutrients>(() => {
        return dailyPlan.meals.flatMap(meal => meal.items).reduce((acc, item) => {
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
    }, [dailyPlan, foodDatabase]);

    const updateMeal = (mealIndex: number, updatedItems: MealItem[]) => {
        const newMeals = [...dailyPlan.meals];
        newMeals[mealIndex].items = updatedItems;
        setDailyPlan({ ...dailyPlan, meals: newMeals });
    };

    const addMeal = () => {
        if (newMealName.trim() === '') return;
        const newMeal: Meal = { name: newMealName, items: [] };
        setDailyPlan(prev => ({ ...prev, meals: [...prev.meals, newMeal] }));
        setNewMealName('');
    };
    
    const deleteMeal = (mealIndex: number) => {
        setDailyPlan(prev => ({
            ...prev,
            meals: prev.meals.filter((_, index) => index !== mealIndex),
        }));
    };

    const toggleDarkMode = () => {
        setIsDarkMode((prev: boolean) => !prev);
    };

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-gray-200">
            <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-10 dark:border-b dark:border-gray-700">
                <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <h1 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">Lifetime Meal Planner</h1>
                    <div className="flex items-center space-x-4">
                        <button 
                            onClick={() => setIsDbModalOpen(true)}
                            className="flex items-center space-x-2 bg-indigo-50 text-indigo-600 font-semibold py-2 px-4 rounded-lg hover:bg-indigo-100 transition-colors dark:bg-gray-700 dark:text-indigo-300 dark:hover:bg-gray-600"
                        >
                           <BookOpenIcon className="w-5 h-5"/>
                           <span>Food Database</span>
                        </button>
                        <button 
                            onClick={toggleDarkMode} 
                            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                            aria-label="Toggle dark mode"
                        >
                            {isDarkMode ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    <div className="lg:col-span-2 space-y-6">
                        {dailyPlan.meals.map((meal, index) => (
                            <MealCard
                                key={`${meal.name}-${index}`}
                                meal={meal}
                                foodDatabase={foodDatabase}
                                updateMeal={(updatedItems) => updateMeal(index, updatedItems)}
                                deleteMeal={() => deleteMeal(index)}
                            />
                        ))}
                        <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                             <input
                                type="text"
                                value={newMealName}
                                onChange={(e) => setNewMealName(e.target.value)}
                                placeholder="New meal name (e.g., 'Post-Workout')"
                                className="flex-grow block w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900 dark:text-gray-100 dark:placeholder-gray-400"
                            />
                            <button onClick={addMeal} className="bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105">
                                <PlusIcon className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                    <div className="lg:col-span-1">
                        <DailySummary totals={dailyTotals} targets={targets} setTargets={setTargets} />
                    </div>
                </div>
            </main>

            <FoodDatabaseModal
                isOpen={isDbModalOpen}
                onClose={() => setIsDbModalOpen(false)}
                foodDatabase={foodDatabase}
                setFoodDatabase={setFoodDatabase}
            />
        </div>
    );
};

export default App;
