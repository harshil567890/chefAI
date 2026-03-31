'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { X, Plus, Clock, Users, ChefHat } from 'lucide-react';
import { useRecipe } from '../hooks/useRecipe';

const schema = z.object({
  ingredients: z.array(z.string()).min(1, 'Add at least one ingredient'),
  cuisine: z.string().min(1, 'Select a cuisine'),
  dietary: z.array(z.string()),
  servings: z.number().min(1).max(10),
  cookTime: z.number().min(15).max(180),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']),
});

const cuisines = ['Italian', 'Indian', 'Chinese', 'Mexican', 'Thai', 'American', 'French', 'Japanese', 'Mediterranean'];
const dietaryOptions = ['Vegan', 'Vegetarian', 'Keto', 'Gluten-Free', 'Dairy-Free', 'High-Protein'];

export default function RecipeForm() {
  const { generateRecipe, isGenerating } = useRecipe();
  const [ingredientInput, setIngredientInput] = useState('');

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      ingredients: [],
      cuisine: 'Italian',
      dietary: [],
      servings: 2,
      cookTime: 45,
      difficulty: 'Medium',
    }
  });

  const ingredientsList = watch('ingredients');
  const dietaryList = watch('dietary');
  const watchServings = watch('servings');
  const watchCookTime = watch('cookTime');

  const handleAddIngredient = (e) => {
    e.preventDefault();
    if (ingredientInput.trim() && !ingredientsList.includes(ingredientInput.trim())) {
      setValue('ingredients', [...ingredientsList, ingredientInput.trim()], { shouldValidate: true });
      setIngredientInput('');
    }
  };

  const removeIngredient = (ing) => {
    setValue('ingredients', ingredientsList.filter(i => i !== ing), { shouldValidate: true });
  };

  const toggleDietary = (diet) => {
    if (dietaryList.includes(diet)) {
      setValue('dietary', dietaryList.filter(d => d !== diet));
    } else {
      setValue('dietary', [...dietaryList, diet]);
    }
  };

  const onSubmit = (data) => {
    generateRecipe(data);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl w-full">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        
        {/* Ingredients */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Ingredients</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={ingredientInput}
              onChange={(e) => setIngredientInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddIngredient(e)}
              placeholder="e.g. Chicken, Tomato, Garlic..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
            <button
              type="button"
              onClick={handleAddIngredient}
              className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-slate-950 border border-emerald-500/20 rounded-xl px-4 transition-colors flex items-center justify-center"
            >
              <Plus size={20} />
            </button>
          </div>
          {errors.ingredients && <p className="text-rose-400 text-xs mt-1.5">{errors.ingredients.message}</p>}
          
          <div className="flex flex-wrap gap-2 mt-3">
            {ingredientsList.map((ing, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5 bg-slate-800 text-slate-200 text-xs px-3 py-1.5 rounded-full border border-slate-700">
                {ing}
                <button type="button" onClick={() => removeIngredient(ing)} className="text-slate-400 hover:text-rose-400 transition-colors">
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Cuisine */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Cuisine</label>
          <select 
            {...register('cuisine')}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-emerald-500 appearance-none"
          >
            {cuisines.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Dietary */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Dietary Preferences</label>
          <div className="flex flex-wrap gap-2">
            {dietaryOptions.map(diet => (
              <button
                key={diet}
                type="button"
                onClick={() => toggleDietary(diet)}
                className={`text-xs px-4 py-2 rounded-full border transition-all ${
                  dietaryList.includes(diet) 
                    ? 'bg-emerald-500 text-slate-950 border-emerald-500 font-medium' 
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-600'
                }`}
              >
                {diet}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Servings */}
          <div>
            <label className="flex items-center text-sm font-medium text-slate-300 mb-2">
              <Users size={16} className="mr-1.5 text-slate-400"/> Servings: {watchServings}
            </label>
            <input 
              type="range" 
              min="1" max="10" 
              {...register('servings', { valueAsNumber: true })}
              className="w-full accent-emerald-500"
            />
          </div>

          {/* Time */}
          <div>
            <label className="flex items-center text-sm font-medium text-slate-300 mb-2">
              <Clock size={16} className="mr-1.5 text-slate-400"/> Time: {watchCookTime}m
            </label>
            <input 
              type="range" 
              min="15" max="180" step="15"
              {...register('cookTime', { valueAsNumber: true })}
              className="w-full accent-emerald-500"
            />
          </div>
        </div>

        {/* Difficulty */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Difficulty</label>
          <div className="grid grid-cols-3 gap-2">
            {['Easy', 'Medium', 'Hard'].map(diff => (
              <label 
                key={diff} 
                className={`text-center py-2 text-sm rounded-xl cursor-pointer border transition-all ${
                  watch('difficulty') === diff 
                    ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' 
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'
                }`}
              >
                <input type="radio" value={diff} {...register('difficulty')} className="hidden" />
                {diff}
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={isGenerating}
          className="w-full bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 font-semibold py-3.5 rounded-xl shadow-lg shadow-emerald-500/20 disabled:opacity-70 disabled:cursor-not-allowed transition-all flex justify-center items-center gap-2 group"
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <ChefHat size={20} className="group-hover:scale-110 transition-transform" />
              Generate Recipe
            </>
          )}
        </button>
      </form>
    </div>
  );
}
