# Sharad Sharma — Portfolio

A production-ready personal portfolio built for Sharad Sharma, a web developer and CS (AI & ML) student.

**Concept:** the whole site is framed as a code editor. The nav bar is a tab strip (`about.tsx`, `skills.json`, `projects.tsx`, `journey.yml`, `contact.ts`), each section opens like a file, and copy is written in real syntax-highlighted snippets rather than generic hero text. It's a design language pulled directly from the subject — a developer's actual workspace — instead of a generic template.

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** — custom design tokens (see `tailwind.config.ts`)
- **Framer Motion** — scroll reveals, hover/tap micro-interactions, accordion transitions
- **lucide-react** — icon set
- Frontend-only. No database, no server required. The contact form opens a pre-filled `mailto:` message — zero backend, zero API keys needed.

## Project structure

```
app/
  layout.tsx          Root layout, SEO/OG metadata, font loading
  page.tsx            Assembles all sections
  globals.css         Design tokens & base styles
  sitemap.ts           Dynamic sitemap.xml
  robots.ts            Dynamic robots.txt
  opengraph-image.tsx  Dynamically generated OG share image
components/
  EditorTabs.tsx       Sticky nav styled as editor tabs (scrollspy + mobile menu)
  ProjectCard.tsx       Expandable project card
  Footer.tsx
  sections/            One component per page section
  ui/                   Reusable primitives (Reveal, Tag, CommentHeader, icons)
data/                  All content lives here — edit these files to update the site
  profile.ts           Name, bio, contact info, socials, stats
  skills.ts            Skill groups
  projects.ts          Project details
  journey.ts           Education timeline
public/
  resume.pdf           Downloadable resume
  images/profile.jpeg  Profile photo
  favicon.svg
```

## Editing content

You almost never need to touch component code to update the site — everything lives in `data/`:

- **Personal info, bio, socials** → `data/profile.ts`
- **Skills** → `data/skills.ts`
- **Projects** → `data/projects.ts` (add a new object to the array to add a project)
- **Education / timeline** → `data/journey.ts`
- **Certifications & Achievements** → currently an intentional empty state in `components/sections/Credentials.tsx` (look for `// TODO` comments) — replace with real entries once you have them, following the same card pattern used elsewhere.
- **Resume** → replace `public/resume.pdf` with an updated file (keep the same filename, or update the reference in `components/EditorTabs.tsx` and `data/profile.ts`).

## Running locally

Requires Node.js 18.18+ (Node 20+ recommended).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To test the production build locally:

```bash
npm run build
npm run start
```

## Deploying

### Vercel (recommended — built by the same team as Next.js)

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset auto-detects as **Next.js** — no config needed.
4. Click **Deploy**. You'll get a live URL in about a minute.
5. Optional: add a custom domain under **Project → Settings → Domains**.

### Netlify

1. Push to GitHub.
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project**.
3. Build command: `npm run build`. Netlify's Next.js Runtime plugin handles the rest automatically.
4. Deploy, then optionally attach a custom domain under **Site settings → Domain management**.

### Before going live

- Update `SITE_URL` in `app/layout.tsx` and the URLs in `app/sitemap.ts` / `app/robots.ts` from the placeholder `https://sharadsharma.dev` to your real domain (or Vercel-provided URL).
- Swap in real project screenshots in `components/ProjectCard.tsx` if you'd rather use photos than the themed icon illustrations.

## Performance & quality checklist

- ✅ Mobile-first responsive layout, tested down to small phone widths
- ✅ Dark theme with deliberate color tokens (no default template palette)
- ✅ `prefers-reduced-motion` respected — animations disable automatically
- ✅ Visible keyboard focus states throughout
- ✅ Semantic HTML — one `<h1>`, five `<h2>` section headings, labeled form fields, ARIA attributes on interactive elements
- ✅ SEO: metadata, Open Graph + Twitter cards, dynamic sitemap.xml & robots.txt, dynamically generated OG share image
- ✅ Optimized images via `next/image` (AVIF/WebP, responsive sizes)
- ✅ Zero backend — contact form works with no API keys or environment variables

## Notes on the contact form

The form validates client-side, then opens the visitor's email client with a pre-filled message via `mailto:`. This keeps the site fully static and deployable anywhere with zero configuration. If you'd later like true in-page submission (no email client popup), you can swap the `handleSubmit` function in `components/sections/Contact.tsx` for a service like [Resend](https://resend.com), [EmailJS](https://www.emailjs.com), or [Formspree](https://formspree.io) — each has a simple client-side or serverless-function integration.
