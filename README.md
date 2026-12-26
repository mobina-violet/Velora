# Velora

A form builder where you create forms, publish them with a public link and collect responses.
## my velora
![نمای صفحه](public/docs/screenshot.png)

## Features
- Email authentication and password recovery
- Dashboard to create, edit and delete forms
- Drag-and-drop form editor with live preview
- Publish / unpublish with a public page at `/f/[slug]`
- Client and server validation, honeypot spam protection
- Landing page with an interactive builder demo, templates and pricing

## Tech stack
Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Supabase,
React Hook Form, Zod, dnd-kit, Motion, Recharts

## Getting started
```bash
npm install
npm run dev
```

Create `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
APP_URL=http://localhost:3000
```

The app expects a Supabase project with the `forms` and `form_responses` tables
and the `get_public_form` function.

## Author
Mobina Mohagheghi - [@mobina-violet](https://github.com/mobina-violet)
