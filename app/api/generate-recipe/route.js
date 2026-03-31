import { NextResponse } from 'next/server';
import { geminiModel, imagenModel } from '../../../lib/gemini';
import { ratelimit } from '../../../lib/ratelimit';
import { z } from 'zod';

const requestSchema = z.object({
  ingredients: z.array(z.string()),
  cuisine: z.string(),
  dietary: z.array(z.string()),
  servings: z.number(),
  cookTime: z.number(),
  difficulty: z.string()
});

export async function POST(req) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const { success } = await ratelimit.limit(ip);
    
    if (!success) {
      return NextResponse.json({ error: "Rate limit exceeded. Try again later." }, { status: 429 });
    }

    const body = await req.json();
    const validatedData = requestSchema.safeParse(body);

    if (!validatedData.success) {
      return NextResponse.json({ error: "Invalid request data" }, { status: 400 });
    }

    const { ingredients, cuisine, dietary, servings, cookTime, difficulty } = validatedData.data;

    const prompt = `
      Create a detailed recipe using these ingredients: ${ingredients.join(", ")}.
      Cuisine: ${cuisine}. 
      Dietary restrictions: ${dietary.length ? dietary.join(", ") : "None"}.
      Servings: ${servings}. 
      Max total time (prep + cook): ${cookTime} minutes.
      Difficulty: ${difficulty}.

      Return ONLY a valid JSON object with this exact structure, nothing else, no markdown formatting like \`\`\`json:
      {
        "recipeName": "string",
        "description": "string (2 mouth-watering sentences)",
        "prepTime": number (minutes),
        "cookTime": number (minutes),
        "servings": number,
        "difficulty": "${difficulty}",
        "cuisine": "${cuisine}",
        "ingredients": [{"item": "string", "amount": "string", "unit": "string"}],
        "instructions": [{"step": number, "title": "string", "description": "string"}],
        "tips": ["string", "string", "string"],
        "nutrition": {"calories": number, "protein": number, "carbs": number, "fat": number, "fiber": number},
        "imagePrompt": "string (detailed Imagen 3 prompt: photorealistic, top-down food photography, bright natural lighting, high resolution, appetizing)",
        "tags": ["string"]
      }`;

    const result = await geminiModel.generateContent(prompt);
    let recipeText = result.response.text().trim();
    
    // Clean up potential markdown formatting in Gemini response
    if (recipeText.startsWith('```json')) {
      recipeText = recipeText.replace(/^```json\s*/, '').replace(/```$/, '');
    } else if (recipeText.startsWith('```')) {
      recipeText = recipeText.replace(/^```\s*/, '').replace(/```$/, '');
    }
    
    const recipe = JSON.parse(recipeText);

    let imageUrl = '';
    try {
      if (recipe.imagePrompt) {
        // Since @google/generative-ai package might not fully expose Imagen 3 perfectly through standard content generation, 
        // we'll format a custom API call, or fallback.
        // Assuming user setup has correct library version and method
        const imgResult = await imagenModel.generateImages({
          prompt: recipe.imagePrompt,
          numberOfImages: 1,
          outputOptions: {
            mimeType: 'image/jpeg'
          }
        });
        
        let base64Image = imgResult.images[0].imageBytes;
        imageUrl = `data:image/jpeg;base64,${base64Image}`;
      }
    } catch (imgError) {
      console.error("Imagen error, using fallback unsplash", imgError);
      const query = encodeURIComponent(recipe.recipeName);
      imageUrl = `https://source.unsplash.com/800x600/?${query},food`;
    }

    return NextResponse.json({ recipe, imageUrl });

  } catch (error) {
    console.error("Recipe generation error:", error);
    
    // Check if the error is due to Gemini API Rate Limits or Quota
    if (error?.status === 429 || error?.message?.includes("429") || error?.message?.includes("quota")) {
      return NextResponse.json({ 
        error: "AI quota exceeded. We are receiving too many requests right now. Please wait a minute and try again." 
      }, { status: 429 });
    }

    return NextResponse.json({ error: "Failed to generate recipe. Please try again." }, { status: 500 });
  }
}
