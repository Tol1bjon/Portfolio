# Portfolio Project Progress & Handoff

## Stack & Structure
- Framework: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/turbopack`), `motion` (`motion/react`).
- Root directory: `my-app/`
- Design reference: Minimalist dark-first portfolio (`#0c0c0b` background, `#f3f3f1` foreground, `#969692` muted text, `max-w-4xl` centered layout).

## Completed
1. **Theme & Layout (`app/globals.css`, `app/layout.tsx`)**
   - Configured `.dark` class-based theming with CSS variables (`--background`, `--foreground`, `--muted`, `--border`) mapped in `@theme inline`.
   - Default theme on `<html>` is `dark`.
   - Mounted `<Header />` in `app/layout.tsx` and wrapped `{children}` in `<main className="mx-auto w-full max-w-3xl flex-1 px-6 pt-20 pb-16">`.
   - Removed stray character `Б` that was in `layout.tsx`.

2. **Header (`app/header.tsx`)**
   - Replaced reference `devn.` text logo with the project's `RT` SVG logo (from `app/RT.logo.svg`, using `stroke="currentColor"` so it adapts to dark/light themes).
   - Fixed top bar (`fixed top-0 left-0 right-0 z-50`) that becomes semi-transparent with backdrop blur (`bg-background/75 backdrop-blur-md`) when `window.scrollY > 10`.
   - Navigation items on the right:
     - `blog` (`/blog`) — hover tooltip `Blog` (`B`)
     - `bookmarks` (`/bookmarks`) — hover tooltip `Bookmarks` (`K`)
     - GitHub icon (`GITHUB_URL` placeholder `https://github.com`) — hover tooltip `GitHub` (`G + H`)
     - Theme toggle button (Moon/Sun icon) — hover tooltip `Toggle theme` (`D`)
   - Implemented keyboard shortcuts (`B`, `K`, `G + H`, `D`), ignoring inputs/textareas/contentEditable.

3. **404 Page (`app/not-found.tsx`)**
   - Centered `4</>4` display (`</>` in `text-muted` monospace) with subtitle and a `На главную` link button to `/`.

4. **Hero Section & Info API (`app/API/Info/route.ts`, `app/Components/Section1.tsx`, `app/Components/Section1Client.tsx`, `app/page.tsx`)**
   - Fixed `GET` handler in `app/API/Info/route.ts` serving `Info` from `app/Info.ts`.
   - `Section1`, `Section2`, `Stack`, and `Work` now import `Info` directly from `@/app/Info` instead of making self-requests to `http://localhost:3000/API/Info` (fixing `ECONNREFUSED 127.0.0.1:3000` in Vercel production). `app/API/Info/route.ts` is preserved for external consumers.
   - `Section1Client` uses `motion` (`motion/react`) for subtle entrance & button hover, displays `RT` SVG placeholder when `info.avatar` is empty, and wires `Email [E]` (`mailto:`) and `CV [R]` (`/cv.pdf`) with keyboard shortcuts.

5. **Experience / Learning Journey (`app/Info.ts`, `app/Components/Section2.tsx`, `app/Components/Section2Client.tsx`)**
   - Added `experience` array (`Soft Club`, `Personal Development`, `Team Projects`) to `app/Info.ts` (served by `/API/Info`).
   - `Section2` fetches `experience` via `axios.get` and renders `Section2Client` with expandable rows (`AnimatePresence` from `motion/react`) and tech badges.

6. **Stack Grid (`app/Info.ts`, `app/Components/Stack.tsx`, `app/Components/StackClient.tsx`, `app/page.tsx`)**
   - Moved `stack` array (20 items) into `app/Info.ts` (served by `/API/Info`).
   - `Stack` (Server Component) fetches `stack` via `axios.get` inside `<Suspense>` and renders `StackClient` (`grid-cols-2 sm:grid-cols-4 md:grid-cols-5`, `h-9 w-9` icons, `text-sm` labels).

7. **Work Section (`app/Info.ts`, `app/Components/Work.tsx`, `app/Components/WorkClient.tsx`, `app/page.tsx`)**
   - Added 8 verified projects (`No Doors Technology`, `ABC Auto`, `ADL`, `FastCart`, `Metrology`, `Toucha`, `Catalyst Analytics`, `GMC — City Medical Center`) to `app/Info.ts` after inspecting each GitHub repo.
   - `Work` fetches `projects` via `axios.get` inside `<Suspense>` and renders `WorkClient` (2-column card grid, `View all` toggle, `GitHub` link on all cards, `Live Demo` only on deployed Vercel projects).

8. **GitHub Contributions (`app/Components/GitHubContributions.tsx`, `app/Components/GitHubContributionsClient.tsx`, `app/page.tsx`)**
   - `GitHubContributions` (Server Component) fetches `https://github-contributions-api.jogruber.de/v4/Tol1bjon?y=last` via `axios.get` inside `<Suspense>`.
   - `GitHubContributionsClient` renders the 12-month contribution heatmap grid with month labels, hover titles, total count, and `Less ... More` legend.

## Pending / Next Steps
- Update `GITHUB_URL` in `app/header.tsx` once the user provides their GitHub profile URL.
- Build Home page sections (`app/page.tsx`) using the user's personal data (to be provided):
  - Hero (avatar, name, role, bio, Email `E`, CV `R`)
  - Experience
  - Work (projects + `View all`)
  - Education
  - Stack (tool grid)
  - GitHub Contributions
  - Templates (if applicable)
  - Connect (2x2 social grid)
  - Writing (2x2 articles)
  - Footer (with `RT` logo / user attribution)
- Build `/blog`, `/bookmarks`, and any other pages once reference screenshots and data are provided.
