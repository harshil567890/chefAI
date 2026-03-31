'use client';

import { useEffect, useState } from 'react';
import { useRecipe } from '../../hooks/useRecipe';
import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'next/navigation';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import RecipeCard from '../../components/RecipeCard';
import { Search, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dashboard() {
  const { savedRecipes, fetchSavedRecipes, isFetching, deleteRecipe, searchQuery, setSearchQuery } = useRecipe();
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/');
    } else if (isAuthenticated) {
      fetchSavedRecipes();
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading || isFetching) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          <LoadingSkeleton />
          <div className="hidden md:block"><LoadingSkeleton /></div>
          <div className="hidden xl:block"><LoadingSkeleton /></div>
        </div>
      </div>
    );
  }

  const filteredRecipes = savedRecipes.filter(recipe => 
    recipe.recipeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    recipe.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-50 mb-2">My Saved Recipes</h1>
          <p className="text-slate-400 text-sm">
            You have {savedRecipes.length} recipes in your collection.
          </p>
        </div>
        
        <div className="relative w-full md:w-72">
          <input 
            type="text"
            placeholder="Search recipes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors"
          />
          <Search className="absolute left-3 top-3 text-slate-500" size={18} />
        </div>
      </div>

      {filteredRecipes.length === 0 ? (
        <div className="text-center py-20 bg-slate-900/50 border border-slate-800 rounded-3xl">
          <p className="text-slate-400 text-lg">No recipes found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredRecipes.map((recipe) => (
              <motion.div 
                key={recipe._id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative group h-full"
              >
                <div onClick={() => router.push(`/recipe/${recipe._id}`)} className="cursor-pointer h-full transition-transform hover:-translate-y-1">
                  <RecipeCard recipe={recipe} imageUrl={recipe.imageUrl} />
                </div>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setDeleteConfirm(recipe._id);
                  }}
                  className="absolute top-4 right-4 p-2 bg-rose-500/80 hover:bg-rose-500 text-white rounded-lg backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all z-10"
                >
                  <Trash2 size={18} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900 border border-slate-800 p-6 rounded-2xl max-w-md w-full shadow-2xl"
          >
            <h3 className="text-xl font-bold text-slate-50 mb-2">Delete Recipe?</h3>
            <p className="text-slate-400 mb-6">Are you sure you want to delete this recipe? This action cannot be undone.</p>
            <div className="flex gap-4 justify-end">
              <button 
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 text-slate-300 hover:bg-slate-800 rounded-xl transition-colors text-sm font-medium"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  deleteRecipe(deleteConfirm);
                  setDeleteConfirm(null);
                }}
                className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-xl transition-colors text-sm font-medium"
              >
                Yes, Delete
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
