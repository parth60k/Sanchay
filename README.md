# Career Continuity Passport

**Your career should move with you.**

A frontend prototype helping military spouses preserve, connect, and communicate their professional journey when family relocations interrupt employment.

> ⚠️ **Prototype Disclaimer:** This is a frontend-only prototype using **fictional sample data** stored locally in your browser. It is not a job portal, recruitment marketplace, government system, or official verification platform, and it is not affiliated with or verified by the Indian Armed Forces, Ministry of Defence, or any government authority.

**Repository:** `https://github.com/parth60k/Boli-Pune-hacks.git`

---

## The Problem

Frequent military postings can force spouses to change cities, leave roles, pause careers, and repeatedly explain employment gaps. Standard chronological resumes often fragment experience across locations and cause automated filters to penalize transitions without context.

## What Career Continuity Passport Does

A military spouse's experience should travel with them — their career should not restart every time the family moves.

1. **Overview & Context Landing Page:** Explains why relocation context matters, walks through the 3-step workflow, and previews a fictional sample timeline.
2. **Profile & Experience Builder:** Lets users enter their professional profile, work experience, education/certifications, and portable skills.
3. **Relocation Context on the Timeline:** Lets users record relocation periods (`origin → destination`, timeframe, reason/context, and activities such as certifications or consulting) without collecting sensitive military unit, rank, or deployment details.
4. **Unified Chronological Timeline:** Automatically merges employment roles and relocation transitions into a single reverse-chronological narrative (`dateUtils.ts`), framing career interruptions as life context rather than personal failure.
5. **Document Preview & Print-to-PDF:** Formats the passport into a clean, self-declared candidate summary ready to print or save as PDF via the browser (`Print > Save as PDF`), with navigation and form controls hidden via `@media print`.
6. **Local Browser Persistence:** Saves changes automatically in `localStorage` with one-click **Load Sample** and **Clear Blank** actions.

---

## Tech Stack

| Layer | Choice |
|---|---|
| UI | React 19 + TypeScript |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Icons | `lucide-react` |
| Persistence | Browser `localStorage` |
| PDF Export | Native browser print (`@media print` stylesheet) |

No backend, database, authentication, or external APIs are used.

---

## Project Structure

```text
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx                       # Hash/view switching (#/passport) and layout shell
    ├── main.tsx                      # Application entry point
    ├── index.css                     # Tailwind v4 theme tokens & @media print rules
    ├── types/
    │   └── passport.ts               # Passport, Profile, Experience, Education, Transition types
    ├── lib/
    │   ├── dateUtils.ts              # Chronological timeline merging and date-range scoring
    │   ├── sampleData.ts             # Fictional Indian sample profiles (Ananya, Riya, Meera) & blank starter
    │   └── storage.ts                # localStorage load, save, reset, and clear helpers
    ├── components/
    │   ├── Navbar.tsx                # Responsive header & mobile drawer navigation
    │   ├── Footer.tsx                # Prototype disclaimer & quick links
    │   ├── HeroPassportPreview.tsx   # Hero sample card preview
    │   ├── SectionHeading.tsx        # Editorial section header component
    │   ├── CareerTimeline.tsx        # Unified employment + relocation timeline renderer
    │   ├── ExperienceForm.tsx        # Add/edit work experience form
    │   ├── RelocationForm.tsx        # Add/edit relocation transition form
    │   └── PassportPreview.tsx       # Printable self-declared passport document
    └── pages/
        ├── LandingPage.tsx           # Overview, problem framing, how-it-works, sample showcase
        └── PassportPage.tsx          # Passport editor + live document preview
```

---

## Run Locally

**Requirements:** Node.js 20+ and npm. No environment variables are required.

```bash
git clone https://github.com/parth60k/Boli-Pune-hacks.git
cd Boli-Pune-hacks
npm install
npm run dev        # Start local dev server (http://localhost:5173)
npm run build      # Type-check and build production bundle to dist/
npm run preview    # Preview production build locally (http://localhost:4173)
```

---

## Data Storage & Fictional Sample

- **Storage key:** `career_continuity_passport_v1` in `window.localStorage`.
- **Fictional Indian samples:** On first load without saved data, the app loads the primary fictional profile (**Ananya Sharma**, HR & People Operations in Pune, Maharashtra, India) featuring 4 work experiences, 3 family relocations across Pune, Bengaluru, and Jaipur, a contextualized career interruption (`2022–2023`), BBA + HR certifications, and transferable skills. Users can also switch between two alternate fictional Indian profiles (**Riya Verma** — Teacher / Education, and **Meera Nair** — Finance / Accounting) directly in the editor.
- **Resetting data:** Use **Load Sample** to restore the fictional demo profile, or **Clear Blank** to start with an empty passport.

---

## Intentionally Out of Scope

- Job listings, job matching, applications, or employer dashboards
- User accounts, login, or cloud backend storage
- AI recommendations or automated resume scoring
- Official identity verification, background checks, or military/government database integrations
- Collection of sensitive military unit, deployment, rank, or operational details

---

## Deploy (Vercel / Netlify)

1. Push the repository to GitHub (already on `main`).
2. Import the repository into **Vercel** or **Netlify**:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Deploy and verify the live public URL (including **Preview & Print** → **Save as PDF**).
