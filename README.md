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

### FarmFlow release assets

FarmFlow plans are read from the existing `software_products` table; only active products whose
name includes “FarmFlow” are shown. Pricing and license durations are not hard-coded. The product
preview and download remain unavailable until verified release assets are configured:

- `VITE_FARMFLOW_HOME_SCREENSHOT_URL`
- `VITE_FARMFLOW_INTERACT_SCREENSHOT_URL`
- `VITE_FARMFLOW_SETTING_SCREENSHOT_URL`
- `VITE_FARMFLOW_INSTALLER_URL` (public HTTPS URL)

Screenshots must use sanitized demo data and must not contain credentials or other sensitive
account information. The current FarmFlow catalog image contains visible account data and is
intentionally not reused on the FarmFlow page or catalog card. The installer must be an approved,
public release; do not add a broken or unverified download link.

After a schema change, refresh the types:

```bash
npx supabase gen types typescript --project-id jqszlmcwearhovsjknat > database.types.ts
```

Never commit a secret or `service_role` key.
