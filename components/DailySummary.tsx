import React from 'react';
import { MacroNutrients } from '../types';
import { FireIcon } from './icons';

interface DailySummaryProps {
  totals: MacroNutrients;
  targets: MacroNutrients;
  setTargets: React.Dispatch<React.SetStateAction<MacroNutrients>>;
}

const MacroCircle: React.FC<{ label: string; value: number; target: number; color: string; unit: string }> = ({ label, value, target, color, unit }) => {
  const percentage = target > 0 ? Math.min((value / target) * 100, 100) : 0;
  const strokeDasharray = 2 * Math.PI * 45;
  const strokeDashoffset = strokeDasharray - (percentage / 100) * strokeDasharray;

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle
            className="text-gray-200 dark:text-gray-700"
            strokeWidth="8"
            stroke="currentColor"
            fill="transparent"
            r="45"
            cx="50"
            cy="50"
          />
          <circle
            className={color}
            strokeWidth="8"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r="45"
            cx="50"
            cy="50"
            style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold text-gray-800 dark:text-gray-100">{Math.round(value)}</span>
          <span className="text-xs text-gray-500 dark:text-gray-400">/ {target}{unit}</span>
        </div>
      </div>
      <p className="mt-2 font-semibold text-gray-600 dark:text-gray-300">{label}</p>
    </div>
  );
};


const DailySummary: React.FC<DailySummaryProps> = ({ totals, targets, setTargets }) => {
  const handleTargetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTargets(prev => ({ ...prev, [name]: Number(value) }));
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg sticky top-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Daily Summary</h2>
        <FireIcon className="w-8 h-8 text-orange-500" />
      </div>

      <div className="flex flex-col items-center mb-8">
        <span className="text-5xl font-bold text-orange-500 tracking-tight">{Math.round(totals.calories)}</span>
        <span className="text-lg text-gray-500 dark:text-gray-400">/ {targets.calories} kcal burned</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 text-center">
          <MacroCircle label="Protein" value={totals.protein} target={targets.protein} color="text-sky-500" unit="g" />
          <MacroCircle label="Carbs" value={totals.carbs} target={targets.carbs} color="text-rose-500" unit="g" />
          <MacroCircle label="Fat" value={totals.fat} target={targets.fat} color="text-amber-500" unit="g" />
          <MacroCircle label="Fiber" value={totals.fiber} target={targets.fiber} color="text-green-500" unit="g" />
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-3">Set Your Targets</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">Calories (kcal)</label>
            <input
              type="number"
              name="calories"
              value={targets.calories}
              onChange={handleTargetChange}
              className="mt-1 block w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">Protein (g)</label>
            <input
              type="number"
              name="protein"
              value={targets.protein}
              onChange={handleTargetChange}
              className="mt-1 block w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">Carbs (g)</label>
            <input
              type="number"
              name="carbs"
              value={targets.carbs}
              onChange={handleTargetChange}
              className="mt-1 block w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">Fat (g)</label>
            <input
              type="number"
              name="fat"
              value={targets.fat}
              onChange={handleTargetChange}
              className="mt-1 block w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900 dark:text-gray-100"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">Fiber (g)</label>
            <input
              type="number"
              name="fiber"
              value={targets.fiber}
              onChange={handleTargetChange}
              className="mt-1 block w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900 dark:text-gray-100"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailySummary;
