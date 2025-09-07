import React, { useState } from 'react';
import { FoodItem } from '../types';
import { PencilIcon, TrashIcon, PlusIcon } from './icons';

interface FoodDatabaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  foodDatabase: FoodItem[];
  setFoodDatabase: React.Dispatch<React.SetStateAction<FoodItem[]>>;
}

const FoodDatabaseModal: React.FC<FoodDatabaseModalProps> = ({ isOpen, onClose, foodDatabase, setFoodDatabase }) => {
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [currentItem, setCurrentItem] = useState<Partial<FoodItem>>({});
  
  const inputClasses = "block w-full bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm text-gray-900 dark:text-gray-100 py-1 px-2";

  if (!isOpen) return null;

  const handleEdit = (food: FoodItem) => {
    setIsEditing(food.id);
    setCurrentItem(food);
  };
  
  const handleAddNew = () => {
      const newId = String(Date.now());
      setIsEditing(newId);
      setCurrentItem({ id: newId, name: '', protein: 0, carbs: 0, fat: 0, fiber: 0, calories: 0 });
  };

  const handleSave = () => {
    if (!currentItem.name || !currentItem.id) return;

    const updatedItem: FoodItem = {
      id: currentItem.id,
      name: currentItem.name,
      protein: Number(currentItem.protein || 0),
      carbs: Number(currentItem.carbs || 0),
      fat: Number(currentItem.fat || 0),
      fiber: Number(currentItem.fiber || 0),
      calories: Number(currentItem.calories || 0)
    };
    
    // Recalculate calories if not provided
    if (updatedItem.calories === 0) {
        updatedItem.calories = (updatedItem.protein * 4) + (updatedItem.carbs * 4) + (updatedItem.fat * 9)
    }

    const existingIndex = foodDatabase.findIndex(f => f.id === updatedItem.id);
    if(existingIndex !== -1) {
        setFoodDatabase(db => db.map(item => item.id === updatedItem.id ? updatedItem : item));
    } else {
        setFoodDatabase(db => [...db, updatedItem]);
    }

    setIsEditing(null);
    setCurrentItem({});
  };

  const handleDelete = (id: string) => {
    setFoodDatabase(db => db.filter(item => item.id !== id));
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setCurrentItem(prev => ({ ...prev, [name]: value }));
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 w-full max-w-5xl max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Food Database</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white text-3xl leading-none">&times;</button>
        </div>
        
        <div className="flex-grow overflow-y-auto">
            <div className="grid grid-cols-12 gap-4 font-semibold text-gray-500 dark:text-gray-400 px-4 py-2 border-b dark:border-gray-700">
                <div className="col-span-4">Name</div>
                <div className="col-span-1 text-center">Protein</div>
                <div className="col-span-1 text-center">Carbs</div>
                <div className="col-span-1 text-center">Fat</div>
                <div className="col-span-1 text-center">Fiber</div>
                <div className="col-span-2 text-center">Calories</div>
                <div className="col-span-2 text-center">Actions</div>
            </div>
            
            {foodDatabase.map((food) => (
                isEditing === food.id ? (
                <div key={food.id} className="grid grid-cols-12 gap-2 items-center p-4 border-b dark:border-gray-700 bg-indigo-50 dark:bg-gray-700/50">
                    <input name="name" value={currentItem.name} onChange={handleInputChange} className={`col-span-4 ${inputClasses}`}/>
                    <input name="protein" type="number" value={currentItem.protein} onChange={handleInputChange} className={`col-span-1 text-center ${inputClasses}`}/>
                    <input name="carbs" type="number" value={currentItem.carbs} onChange={handleInputChange} className={`col-span-1 text-center ${inputClasses}`}/>
                    <input name="fat" type="number" value={currentItem.fat} onChange={handleInputChange} className={`col-span-1 text-center ${inputClasses}`}/>
                    <input name="fiber" type="number" value={currentItem.fiber} onChange={handleInputChange} className={`col-span-1 text-center ${inputClasses}`}/>
                    <input name="calories" type="number" value={currentItem.calories} onChange={handleInputChange} className={`col-span-2 text-center ${inputClasses}`}/>
                    <div className="col-span-2 flex justify-center space-x-2">
                        <button onClick={handleSave} className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 font-semibold">Save</button>
                        <button onClick={() => setIsEditing(null)} className="text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200">Cancel</button>
                    </div>
                </div>
                ) : (
                <div key={food.id} className="grid grid-cols-12 gap-4 items-center px-4 py-3 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <div className="col-span-4 font-medium text-gray-800 dark:text-gray-100">{food.name}</div>
                    <div className="col-span-1 text-center text-sky-600 dark:text-sky-400">{food.protein}</div>
                    <div className="col-span-1 text-center text-rose-600 dark:text-rose-400">{food.carbs}</div>
                    <div className="col-span-1 text-center text-amber-600 dark:text-amber-400">{food.fat}</div>
                    <div className="col-span-1 text-center text-green-600 dark:text-green-400">{food.fiber}</div>
                    <div className="col-span-2 text-center font-semibold text-indigo-600 dark:text-indigo-400">{Math.round(food.calories)}</div>
                    <div className="col-span-2 flex justify-center space-x-4">
                        <button onClick={() => handleEdit(food)} className="text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400"><PencilIcon className="w-5 h-5"/></button>
                        <button onClick={() => handleDelete(food.id)} className="text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400"><TrashIcon className="w-5 h-5"/></button>
                    </div>
                </div>
                )
            ))}
        </div>

        <div className="mt-6">
            <button onClick={handleAddNew} className="w-full flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                <PlusIcon className="w-5 h-5 mr-2"/>
                Add New Food
            </button>
        </div>
      </div>
    </div>
  );
};

export default FoodDatabaseModal;
