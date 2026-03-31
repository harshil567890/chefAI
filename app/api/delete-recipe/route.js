import { NextResponse } from 'next/server';
import { connectDB } from '../../../lib/mongodb';
import Recipe from '../../../models/Recipe';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../lib/authOptions';

export async function DELETE(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { recipeId } = await req.json();
    if (!recipeId) {
      return NextResponse.json({ error: "Recipe ID is required" }, { status: 400 });
    }

    await connectDB();
    const deletedRecipe = await Recipe.findOneAndDelete({ 
      _id: recipeId, 
      userId: session.user.id 
    });

    if (!deletedRecipe) {
      return NextResponse.json({ error: "Recipe not found or unauthorized" }, { status: 404 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Delete recipe error:", error);
    return NextResponse.json({ error: "Failed to delete recipe" }, { status: 500 });
  }
}
