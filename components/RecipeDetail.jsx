'use client';

import RecipeCard from './RecipeCard';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function RecipeDetail({ recipe }) {
  return (
    <>
      <Link 
        href="/dashboard" 
        className="inline-flex items-center text-sm text-slate-400 hover:text-emerald-400 mb-6 transition-colors group"
      >
        <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to Dashboard
      </Link>
      <RecipeCard recipe={recipe} imageUrl={recipe.imageUrl} />
    </>
  );
}
