'use client';

import { useRecipe } from '../hooks/useRecipe';
import RecipeForm from '../components/RecipeForm';
import RecipeCard from '../components/RecipeCard';
import { motion } from 'framer-motion';
import { ChefHat } from 'lucide-react';

export default function ClientHome() {
  const { currentRecipe, imageUrl, isGenerating } = useRecipe();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
      {/* Form Section */}
      <div className={`col-span-1 lg:col-span-5 transition-all duration-500 ${currentRecipe || isGenerating ? 'lg:col-span-4' : 'lg:col-start-4 lg:col-span-6'}`}>
        <RecipeForm />
      </div>

      {/* Result Section */}
      {(currentRecipe || isGenerating) && (
        <div className="col-span-1 lg:col-span-8 lg:col-start-5">
          {isGenerating ? (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center space-y-6 bg-slate-900/50 border border-slate-800 rounded-3xl backdrop-blur-sm p-8">
              <div className="relative">
                <div className="w-24 h-24 rounded-full border-4 border-slate-800 border-t-emerald-500 animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <ChefHat size={32} className="text-emerald-400 opacity-50" />
                </div>
              </div>
              <h3 className="text-xl font-medium text-slate-200 animate-pulse">
                Crafting your masterpiece...
              </h3>
              <p className="text-sm text-slate-400">Consulting our AI Michelin-star chef.</p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <RecipeCard recipe={currentRecipe} imageUrl={imageUrl} />
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
