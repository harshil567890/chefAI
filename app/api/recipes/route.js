import { NextResponse } from 'next/server';
import { connectDB } from '../../../lib/mongodb';
import Recipe from '../../../models/Recipe';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../lib/authOptions';

export async function GET(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const searchQuery = searchParams.get('search') || '';
    const sortBy = searchParams.get('sort') || 'newest';

    await connectDB();

    const query = { userId: session.user.id };
    if (searchQuery) {
      query.$or = [
        { recipeName: { $regex: searchQuery, $options: 'i' } },
        { cuisine: { $regex: searchQuery, $options: 'i' } },
        { tags: { $regex: searchQuery, $options: 'i' } }
      ];
    }

    let sortObj = { createdAt: -1 };
    if (sortBy === 'calories') sortObj = { 'nutrition.calories': 1 };
    if (sortBy === 'cookTime') sortObj = { cookTime: 1 };

    const recipes = await Recipe.find(query).sort(sortObj);

    return NextResponse.json(recipes, { status: 200 });
  } catch (error) {
    console.error("Fetch recipes error:", error);
    return NextResponse.json({ error: "Failed to fetch recipes" }, { status: 500 });
  }
}
