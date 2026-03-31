import mongoose from 'mongoose';

const RecipeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  recipeName: { type: String, required: true },
  description: String,
  prepTime: Number,
  cookTime: Number,
  servings: Number,
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'] },
  cuisine: String,
  ingredients: [{ item: String, amount: String, unit: String }],
  instructions: [{ step: Number, title: String, description: String }],
  tips: [String],
  nutrition: { calories: Number, protein: Number, carbs: Number, fat: Number, fiber: Number },
  imageUrl: String,
  tags: [String],
  isPublic: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Recipe || mongoose.model('Recipe', RecipeSchema);
