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

### FarmFlow page (`#/farmflow`)

| Source | Purpose |
| --- | --- |
| `software_products` (Supabase) | Plans whose name includes “FarmFlow” |
| `farmflow_screenshots` + `farmflow-assets` | HOME / INTERACT / SETTING previews |
| [HeanLyhoeng/FarmFlow-Releases](https://github.com/HeanLyhoeng/FarmFlow-Releases) (GitHub API) | Release notes, latest `.exe` download URL, size, download count |

Optional env (see `.env.example`):

- `VITE_FARMFLOW_GITHUB_REPO` (default `HeanLyhoeng/FarmFlow-Releases`)
- `VITE_FARMFLOW_INSTALLER_URL` — overrides the GitHub `.exe` link when set

**End-user guide (Khmer):** [docs/FarmFlow-User-Guide.km.md](docs/FarmFlow-User-Guide.km.md) — install, license, MuMu/ADB, updates, troubleshooting. The same content is rendered on the FarmFlow page under **USER GUIDE** and published as `/docs/FarmFlow-User-Guide.km.md` after build.

### Deploy the live site (heanlyhoeng.xyz)

**Production is on Vercel** (response header `server: Vercel`), not Firebase. Pushing to `main` on GitHub usually triggers a Vercel redeploy when the repo is connected in the [Vercel dashboard](https://vercel.com).

```bash
npm run build   # optional local check
git push origin main
```

Or with the Vercel CLI (after `npx vercel login` and linking the project once):

```bash
npx vercel --prod
```

### Firebase Hosting (optional / legacy)

`.firebaserc` still references `nuelfoliouxui-portfolio`. That project is **not** visible to `heanlyhoeng@gmail.com` (only `compelling-medium-pdrm3` is). `npm run deploy:hosting` will fail until you either log in with the Google account that owns `nuelfoliouxui-portfolio`, or run `firebase use compelling-medium-pdrm3` and map a custom domain there. It does **not** update heanlyhoeng.xyz while the domain stays on Vercel.

Screenshots must use sanitized demo data only. Do not commit secrets or `service_role` keys.

After a schema change, refresh the types:

```bash
npx supabase gen types typescript --project-id jqszlmcwearhovsjknat > database.types.ts
```

Never commit a secret or `service_role` key.
