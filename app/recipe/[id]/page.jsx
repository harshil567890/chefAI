import { connectDB } from '../../../lib/mongodb';
import Recipe from '../../../models/Recipe';
import RecipeDetail from '../../../components/RecipeDetail';

/**
 * Generate Dynamic SEO Metadata
 */
export async function generateMetadata({ params }) {
  await connectDB();
  const recipe = await Recipe.findById(params.id).lean();
  
  if (!recipe) {
    return {
      title: 'Recipe Not Found - ChefAI',
      description: 'The recipe you are looking for does not exist.'
    };
  }

  return {
    title: ` - ChefAI`,
    description: recipe.description,
    openGraph: {
      title: ` | ChefAI`,
      description: recipe.description,
      images: [
        {
          url: recipe.imageUrl || '/default-recipe.jpg',
          width: 800,
          height: 600,
          alt: recipe.recipeName,
        }
      ],
      type: 'article',
    }
  };
}

export default async function RecipePage({ params }) {
  await connectDB();
  const recipe = await Recipe.findById(params.id).lean();

  if (!recipe) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <h1 className="text-2xl text-slate-300">Recipe not found.</h1>
      </div>
    );
  }

  // Serialize Mongoose Object IDs
  const serializedRecipe = JSON.parse(JSON.stringify(recipe));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <RecipeDetail recipe={serializedRecipe} />
    </div>
  );
}
