'use client';

import { useRecipe } from '../hooks/useRecipe';
import { useAuth } from '../hooks/useAuth';
import { Clock, Users, Flame, Save, Printer, Share2, Heart } from 'lucide-react';
import Image from 'next/image';
import NutritionBadge from './NutritionBadge';
import toast from 'react-hot-toast';

export default function RecipeCard({ recipe, imageUrl }) {
  const { saveRecipe, isSaving } = useRecipe();
  const { isAuthenticated } = useAuth();

  if (!recipe) return null;

  const handleSave = () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to save recipes');
      return;
    }
    saveRecipe({ ...recipe, imageUrl });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-full print:bg-white print:text-black">
      
      {/* Header Image */}
      <div className="relative h-64 sm:h-80 w-full bg-slate-800">
        {imageUrl ? (
          <Image 
            src={imageUrl} 
            alt={recipe.recipeName}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-slate-500">
            Generating Image...
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6 sm:p-8 w-full">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-emerald-500/20 backdrop-blur-md text-emerald-300 border border-emerald-500/30 text-xs font-semibold px-2.5 py-1 rounded-md uppercase tracking-wider">
              {recipe.cuisine}
            </span>
            <span className="bg-amber-500/20 backdrop-blur-md text-amber-300 border border-amber-500/30 text-xs font-semibold px-2.5 py-1 rounded-md uppercase tracking-wider">
              {recipe.difficulty}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2 leading-tight">
            {recipe.recipeName}
          </h2>
        </div>
      </div>

      <div className="p-6 sm:p-8 flex-grow flex flex-col">
        <p className="text-slate-300 text-base mb-6 leading-relaxed print:text-gray-700">
          {recipe.description}
        </p>

        {/* Quick Stats */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-slate-950 p-4 rounded-2xl border border-slate-800 print:border-gray-300">
          <div className="flex items-center gap-2 text-slate-300">
            <Clock className="text-emerald-500" size={20} />
            <div>
              <p className="text-xs text-slate-500">Total Time</p>
              <p className="font-semibold">{recipe.prepTime + recipe.cookTime} mins</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <Users className="text-emerald-500" size={20} />
            <div>
              <p className="text-xs text-slate-500">Servings</p>
              <p className="font-semibold">{recipe.servings}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <Flame className="text-amber-500" size={20} />
            <div>
              <p className="text-xs text-slate-500">Calories</p>
              <p className="font-semibold">{recipe.nutrition.calories} kcal</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Ingredients */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-lg font-bold text-slate-100 mb-4 border-b border-slate-800 pb-2 print:text-black print:border-gray-300">Ingredients</h3>
            <ul className="space-y-3">
              {recipe.ingredients.map((ing, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                  <span className="text-slate-300 text-sm print:text-gray-800">
                    <span className="font-semibold text-slate-200 print:text-black">{ing.amount} {ing.unit}</span> {ing.item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-lg font-bold text-slate-100 mb-4 border-b border-slate-800 pb-2 print:text-black print:border-gray-300">Instructions</h3>
            <div className="space-y-6">
              {recipe.instructions.map((inst, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400 font-bold text-sm print:border-gray-300 print:text-black print:bg-gray-100">
                    {inst.step}
                  </div>
                  <div>
                    <h4 className="text-slate-200 font-semibold mb-1 text-sm print:text-black">{inst.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed print:text-gray-700">{inst.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Nutrition */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Nutrition per serving</h3>
          <div className="flex flex-wrap gap-3">
            <NutritionBadge label="Protein" value={`${recipe.nutrition.protein}g`} color="bg-blue-500/10 text-blue-400 border-blue-500/20" />
            <NutritionBadge label="Carbs" value={`${recipe.nutrition.carbs}g`} color="bg-orange-500/10 text-orange-400 border-orange-500/20" />
            <NutritionBadge label="Fat" value={`${recipe.nutrition.fat}g`} color="bg-rose-500/10 text-rose-400 border-rose-500/20" />
            <NutritionBadge label="Fiber" value={`${recipe.nutrition.fiber}g`} color="bg-green-500/10 text-green-400 border-green-500/20" />
          </div>
        </div>

        {/* Tips */}
        {recipe.tips && recipe.tips.length > 0 && (
           <div className="mb-8 bg-amber-500/5 border border-amber-500/20 p-4 rounded-xl print:hidden">
             <h4 className="text-amber-400 font-semibold mb-2 text-sm">Chef's Tips</h4>
             <ul className="list-disc list-inside text-slate-300 text-sm space-y-1 ml-4">
               {recipe.tips.map((tip, i) => <li key={i}>{tip}</li>)}
             </ul>
           </div>
        )}

        {/* Actions */}
        <div className="mt-auto pt-6 border-t border-slate-800 flex items-center justify-between print:hidden">
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold rounded-xl transition-all disabled:opacity-50"
          >
            <Heart size={18} fill={isSaving ? "currentColor" : "none"} />
            {isSaving ? 'Saving...' : 'Save Recipe'}
          </button>
          
          <div className="flex items-center gap-2">
            <button onClick={handleShare} className="p-2.5 text-slate-400 hover:text-emerald-400 hover:bg-slate-800 rounded-xl transition-all">
              <Share2 size={20} />
            </button>
            <button onClick={handlePrint} className="p-2.5 text-slate-400 hover:text-emerald-400 hover:bg-slate-800 rounded-xl transition-all">
              <Printer size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
