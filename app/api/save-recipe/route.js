import { NextResponse } from 'next/server';
import { connectDB } from '../../../lib/mongodb';
import Recipe from '../../../models/Recipe';
import User from '../../../models/User';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../lib/authOptions';

export async function POST(req) {
  try {
    await connectDB();

    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await req.json();

    const userId = session.user.id || (session.user.email ? (await User.findOne({ email: session.user.email }))?._id : null);
    if (!userId) {
      return NextResponse.json({ error: "Unable to resolve user account" }, { status: 401 });
    }

    const newRecipe = await Recipe.create({
      ...data,
      userId
    });

    return NextResponse.json(newRecipe, { status: 201 });
  } catch (error) {
    console.error("Save recipe error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to save recipe" },
      { status: 500 }
    );
  }
}
