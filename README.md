# Clyro Website

The official website for Clyro - Code Intelligence for Growing Teams.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- Three.js (for PixelBlast background effect)
- Supabase (waitlist management)

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the values:

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Project Structure

```
src/
  components/
    hero.tsx          # Main hero section with waitlist form
    pixel.tsx         # PixelBlast Three.js background effect
    DecryptedText.tsx # Animated text decrypt effect
  lib/
    supabase.ts       # Supabase client configuration
  assets/
    logo.svg          # Clyro logo
    fav.svg           # Favicon
public/
  fav.svg             # Favicon
  llm.txt             # AI/LLM crawler information
  robots.txt          # Search engine crawler rules
```
