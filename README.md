# ChefAI

ChefAI is a Next.js 14 recipe generator that turns ingredients into full recipes, nutrition data, and shareable recipe cards. It uses Gemini for recipe generation, MongoDB for persistence, NextAuth for authentication, Redux Toolkit for state, and Tailwind CSS for the UI.

## Features

- AI recipe generation from ingredients, cuisine, dietary needs, time, and difficulty
- Saved recipes dashboard with search and delete
- Google and credentials authentication with NextAuth
- MongoDB persistence for users and recipes
- Upstash Redis rate limiting
- Responsive dark UI built with Tailwind CSS

## Tech Stack

- Next.js 14 App Router
- React 18
- Redux Toolkit
- MongoDB + Mongoose
- NextAuth
- Google Gemini API
- Upstash Redis
- Tailwind CSS

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy [`.env.example`](.env.example) to `.env.local` and fill in your values.

Required variables:

- `GEMINI_API_KEY`
- `MONGODB_URI`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `NEXT_PUBLIC_APP_URL`

### 3. Run the app

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Environment File Rules

- Never commit `.env` or `.env.local`
- Keep only placeholder values in `.env.example`
- Rotate any secret keys that were ever committed or shared

## Deployment

The project is ready for Vercel deployment.

1. Push the repo to GitHub
2. Add the required environment variables in Vercel
3. Deploy the repository from the Vercel dashboard

## Project Structure

- `app/` app router pages and API routes
- `components/` shared UI components
- `hooks/` typed-free custom hooks for Redux access
- `lib/` external service clients and helpers
- `models/` Mongoose models
- `store/` Redux store and slices

## Notes

- Do not store production credentials in the repository
- Use `.env.example` as the template for local setup
- If a secret was ever committed, rotate it before publishing
