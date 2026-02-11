# Setup Instructions

## Environment Variables

1. Copy the environment template:
   ```bash
   cp .env.example .env
   ```

2. Fill in your Supabase credentials in `.env`:
   ```
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

## Supabase Setup

1. Create a new Supabase project
2. Run the SQL schema from `supabase-schema.sql` in your Supabase SQL editor
3. Get your project URL and anon key from Supabase settings
4. Add them to your `.env` file

## Running the App

```bash
npm run dev
```

## Features Implemented

- ✅ Tailwind CSS conversion from inline styles
- ✅ Glassmorphism overlay design
- ✅ Centered tagline "Code intelligence for growing teams"
- ✅ Email waitlist form with validation
- ✅ Supabase integration for data storage
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Accessibility features (ARIA labels, keyboard navigation)
- ✅ Form states (loading, success, error)
- ✅ Smooth animations and transitions
- ✅ Error handling for duplicate emails

## Form Features

- Email format validation
- Empty field validation
- Duplicate email detection
- Loading state with spinner
- Success/error messages
- Keyboard accessibility
- Mobile responsive design