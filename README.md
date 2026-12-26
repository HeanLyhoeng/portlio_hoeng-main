# Lyhoeng Portfolio

React 19 + Vite + TypeScript, with data and images from Supabase.

## Run locally

Requires Node.js 20.19 or newer.

```bash
git clone https://github.com/HeanLyhoeng/portlio_hoeng-main.git
cd portlio_hoeng-main
npm install
cp .env.example .env
npm run dev        # http://localhost:3000
```

Other commands: `npm run build` (output in `dist/`), `npm run preview`, `npm run typecheck`.

## Supabase

Project ref: `jqszlmcwearhovsjknat` (ap-southeast-1).

| Page | Reads / writes |
| --- | --- |
| Hero | `hero_content` |
| Explore My Work, All Works | `hero_slider`, `projects`, `video_links`, bucket `projects` |
| Pricing | `plans`, `features`, `plan_features` |
| Software Sales | `software_products`, bucket `projects/services` |
| Contact form | inserts into `contact_messages` |

After a schema change, refresh the types:

```bash
npx supabase gen types typescript --project-id jqszlmcwearhovsjknat > database.types.ts
```

Never commit a secret or `service_role` key.
