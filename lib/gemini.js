import { GoogleGenerativeAI } from '@google/generative-ai';

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is not defined in environment variables. Please check your .env.local file.");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const geminiModel = genAI.getGenerativeModel({
  model: 'gemini-2.5-flash'
});

export const imagenModel = genAI.getGenerativeModel({
  model: 'imagen-3.0-generate-002'
});

export { genAI };
