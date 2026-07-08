Sharad Sharma — Portfolio
I built this as my personal portfolio site. I'm a web developer and CS student focused on AI/ML, and I wanted a portfolio that actually felt like me instead of another templated "hero section, about me, projects grid" layout you see everywhere.
So the whole thing is designed to look and feel like a code editor. The nav bar isn't really a nav bar — it's a tab strip, the same way you'd see open files in VS Code: about.tsx, skills.json, projects.tsx, journey.yml, contact.ts. Each section opens like you're switching tabs in an editor, and even the actual content is written as syntax-highlighted code snippets instead of generic marketing copy. It felt like the most honest way to represent myself — my portfolio literally looks like my workspace.
What it's built with
I went with Next.js 14 using the App Router, and TypeScript throughout. Styling is all Tailwind, but I set up my own design tokens instead of relying on default theme colors — I wanted the palette to feel deliberate. Animations are handled with Framer Motion, mostly scroll reveals and small hover/tap interactions that make the site feel alive without being distracting. Icons come from lucide-react.
There's no backend at all, on purpose. The contact form just opens the visitor's email client with a pre-filled message via mailto:. No database, no API routes, no environment variables to manage. I wanted this to be something I could redeploy anywhere in seconds without worrying about server config.
How I structured everything
app/
  layout.tsx          Root layout, metadata, fonts
  page.tsx            Where all the sections come together
  globals.css         Design tokens and base styles
  sitemap.ts          Generates sitemap.xml
  robots.ts           Generates robots.txt
  opengraph-image.tsx Auto-generates the OG image for link previews
components/
  EditorTabs.tsx      The sticky tab-style nav (handles scrollspy + mobile menu)
  ProjectCard.tsx     Expandable cards for each project
  Footer.tsx
  sections/           One component per section of the page
  ui/                 Small reusable pieces — reveal animations, tags, icons
data/                 This is where all my actual content lives
  profile.ts          My bio, contact info, socials, stats
  skills.ts           Skills, grouped by category
  projects.ts         Details for each project
  journey.ts          Education timeline
public/
  resume.pdf
  images/profile.jpeg
  favicon.svg
I deliberately kept all the real content separate from the components, so updating anything — swapping in a new project, tweaking my bio, updating my skills — never means touching component logic. I just edit the relevant file in data/.
One thing I haven't filled in yet: the certifications/achievements section is intentionally left empty for now (there's a // TODO in Credentials.tsx). I'll drop real entries in there once I have certifications worth showing off.
Running it yourself
You'll need Node 18.18 or newer (I'd recommend 20+).
bashnpm install
npm run dev
Then just open localhost:3000.
If you want to see how the production build behaves:
bashnpm run build
npm run start
How I deployed it
I went with Vercel, mostly because it's built by the same people behind Next.js and the whole thing auto-detects with zero config — push to GitHub, import the repo, hit deploy, and you have a live URL in about a minute. Adding a custom domain afterward is just a couple clicks in the project settings.
Netlify works too, if that's more your thing — same idea, just set the build command to npm run build and let their Next.js runtime plugin handle the rest.
Before I went live, I made sure to update the placeholder domain (https://sharadsharma.dev) across the layout, sitemap, and robots files to my actual domain.
Things I cared about while building this

Making sure it actually works well on small phone screens, not just "responsive" in the loose sense
A dark theme with colors I chose on purpose, not a default palette
Respecting prefers-reduced-motion so animations don't run for people who've turned that off
Visible keyboard focus states everywhere — I didn't want to strip those out for the sake of aesthetics
Proper semantic HTML: one h1, a real heading hierarchy, labeled form inputs, ARIA where needed
SEO basics: metadata, Open Graph and Twitter cards, a generated sitemap and robots.txt, and an auto-generated share image
Images running through next/image for AVIF/WebP and responsive sizing
Keeping it fully static — no backend, no keys, deployable anywhere

About the contact form
It validates everything client-side, then opens the visitor's email app with a pre-filled message using mailto:. That was intentional — it keeps the site fully static and means I never had to think about hosting a backend just for a contact form. If I ever want real in-page submissions down the line, I'd swap out the handleSubmit function in Contact.tsx for something like Resend, EmailJS, or Formspree — all pretty quick integrations if I need them later.
