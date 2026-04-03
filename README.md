# BlogPlatform

A full-stack blog platform built with Next.js 16 and Supabase.

## Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project

## Setup

1. Clone the repo and install dependencies:
   ```bash
   cd frontend
   npm install
   ```

2. Copy `.env.local` and fill in your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

3. Run the schema and seed SQL in the Supabase SQL editor (in order):
   - `../supabase/schema.sql`
   - `../supabase/seed.sql` (optional demo data)

4. Start the development server:
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Running tests

```bash
npm run build && npx playwright test
```

Set `TEST_EMAIL` and `TEST_PASSWORD` to run the full auth + CRUD test suite.
