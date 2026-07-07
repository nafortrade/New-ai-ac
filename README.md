# Libya AI Academy — MVP

A premium, multi-page prototype of **Libya AI Academy**, the national AI learning and
capability-building platform of the **Libya Future Initiative**, aligned with
**Libya AI Strategy 2026–2030**. Flagship program: **One Million AI-Ready Libyans**.

Built with **React + TypeScript + Vite + Tailwind CSS + React Router**. All data is
local mock data — no backend, no authentication, no API keys.

---

## Running locally

```bash
npm install
npm run dev        # start dev server (http://localhost:5173)
npm run build      # type-check + production build → dist/
npm run preview    # serve the production build locally
```

## Pages & routes

| Route | Page |
| --- | --- |
| `/` | Home — hero, mission, stats, featured tracks, AI teacher preview, partners, CTA |
| `/programs` | Programs catalog — all 9 academy programs with status badges |
| `/programs/one-million` | Flagship program — modules, outcomes, timeline, certificate preview |
| `/courses` | Course catalog — filterable by track (`?filter=Government`, etc.) |
| `/learn/:courseId` | Lesson player — AI avatar stage, transcript, notes, quiz, AI teacher chat |
| `/learn/:courseId/:lessonId` | Lesson player with a specific lesson selected |
| `/dashboard` | Student dashboard — progress, streak, activity chart, certificates, recommendations |
| `/certificates` | Certificates — earned & in-progress credentials, document preview |
| `/impact` | Public impact dashboard — national metrics, sectors, cities |
| `/get-involved` | Partnerships — 6 partner tracks, benefits, contact |
| `/about` | About & contact |
| `*` | Styled 404 |

## File structure

```
src/
├── main.tsx                 # entry point (BrowserRouter)
├── App.tsx                  # route table
├── index.css                # Tailwind layers + design-system utilities (btn, card, glass…)
├── data/
│   └── mockData.ts          # ALL mock data: programs, courses, lessons, transcript,
│                            # quiz, chat, certificates, student progress, impact, partners
├── components/
│   ├── Layout.tsx           # Navbar + Footer + scroll restoration
│   ├── Navbar.tsx           # responsive nav with mobile menu
│   ├── Footer.tsx
│   ├── AvatarStage.tsx      # AI avatar teacher "video" surface with player chrome
│   ├── CertificateDocument.tsx  # official-document certificate rendering
│   ├── SectionHeading.tsx
│   ├── ProgressBar.tsx
│   └── Icon.tsx             # string → lucide icon resolver (data-driven icons)
└── pages/
    ├── Home.tsx  Programs.tsx  OneMillion.tsx  Catalog.tsx  LessonPlayer.tsx
    ├── Dashboard.tsx  Certificates.tsx  Impact.tsx  GetInvolved.tsx
    ├── About.tsx  NotFound.tsx
```

## Design system

- **Colors** (Tailwind `theme.extend.colors`): deep navy (`navy-900/950`), emerald
  (CTAs/accents), soft gold (highlights), pale glass backgrounds.
- **Type**: Sora for display headings, Inter for body (loaded from Google Fonts).
- **Utilities** in `src/index.css`: `.btn-primary`, `.btn-secondary`, `.btn-dark`,
  `.btn-ghost-light`, `.card`, `.card-hover`, `.glass-panel`, `.glass-panel-dark`,
  `.eyebrow`, `.container-page`.

## Mock data organization

Everything lives in `src/data/mockData.ts` as typed exports:

- `programs: Program[]` — 9 academy programs (status, audience, icon, catalog filter)
- `courses: Course[]` — catalog courses (level, category, duration, lessons, progress)
- `lessons: Lesson[]` — AI Foundations lesson list grouped by module
- `sampleTranscript`, `sampleQuiz`, `sampleChat` — lesson-player content
- `certificates: Certificate[]` — earned + in-progress credentials
- `studentProgress` — the mock student "Faress" (streak, activity, next lesson)
- `impact` — national impact metrics (goal, sectors, cities, participation)
- `partnerTracks`, `partnerLogos` — partnership content

## Connecting a real backend later

The UI reads exclusively from `mockData.ts`, so integration is a data-layer swap:

1. **Introduce an API client** (e.g. `src/lib/api.ts`) and replace each mock export
   with a fetch — the TypeScript interfaces in `mockData.ts` (`Program`, `Course`,
   `Lesson`, `Certificate`, …) become your API response contracts.
2. **Add a data-fetching layer** — TanStack Query or SWR pairs well with this
   structure; each page maps to one or two queries.
3. **Authentication** — wrap `/dashboard`, `/certificates`, and `/learn/*` in a
   protected-route component; the navbar already has a natural place for a user menu.
4. **AI teacher chat** — `LessonPlayer.tsx` has a `sendMessage()` stub; point it at a
   streaming chat endpoint (e.g. Claude API via your backend) and replace the canned
   reply.
5. **Certificates** — wire the Download/Share buttons to a PDF-generation endpoint and
   a public verification route keyed by `verificationId`.

## Deployment

Static SPA — deploys anywhere:

- **Vercel**: import the repo → framework preset "Vite" → done. SPA rewrites are automatic.
- **Netlify**: build command `npm run build`, publish directory `dist`, plus a redirect
  for client-side routing: create `public/_redirects` containing `/*  /index.html  200`.
- **Any static host / nginx**: serve `dist/` and rewrite all routes to `/index.html`.
