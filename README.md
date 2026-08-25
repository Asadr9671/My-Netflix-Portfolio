# Asad Asghar | Netflix-Style Portfolio

A cinematic, Netflix-inspired personal portfolio built with React 19, Vite, Tailwind CSS v4,
GSAP and Framer Motion.

**AI & Full-Stack Developer** · Final-year BS Computer Science, FAST-NUCES · Faisalabad, Pakistan

## Sections

| Section | What it shows |
|---|---|
| Hero | Name, role, education, credentials, resume download |
| About | Background, CodeAlpha internship milestones, tech stack |
| Expertise | Four core competencies as stacking gradient cards |
| Skills | Six skill categories in a 3D scroll-pinned carousel |
| Projects | Eight projects in an animated folder-to-grid reveal, linked to live demos |
| Contact | Form that hands off to the visitor's email client via `mailto:` |
| Floating WhatsApp button | Always-on shortcut to a WhatsApp chat with the greeting pre-typed |

## Featured projects

- **Dispatch Freight** — FMCSA truck routing + Hours-of-Service compliance with PDF daily logs. React 19, Django REST, ReportLab. [Live](https://dispatch-freight-chi.vercel.app/)
- **AI Career Navigator** — Resume-vs-role scoring, skill-gap detection, 12-week roadmaps. Next.js 16, TypeScript, Prisma, Gemini AI. [Live](https://ai-career-navigator-official.vercel.app/)
- **AI AlgoQuest** — Gamified visualizer for 7 AI search algorithms. [Live](https://aialgoquest.lovable.app)
- **Dynamic Wumpus Logic Agent** — Knowledge-based agent using propositional inference. [Live](https://dynamic-wumpus-logic-agent-flame.vercel.app/) · [Repo](https://github.com/Asadr9671/Dynamic-Wumpus-Logic-Agent)

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
npm run lint     # eslint
```

## Editing your content

Nearly everything personal lives in one place: **`src/data/profile.js`** — name, role,
education, email, phone, GitHub, LinkedIn, resume path and certificate links. Update it there
and the Hero, About, Contact and Footer all follow.

Section-specific content sits in an array at the top of each component:

- `src/components/Projects.jsx` → `projectsData` (add a `live` URL and the card becomes a clickable link with a LIVE badge)
- `src/components/Skills.jsx` → `skillCategories` (the carousel is pinned for 6 cards; the counter reads `/ 06`)
- `src/components/Expertise.jsx` → `expertiseData`

Your resume PDF is served from `public/Asad-Asghar-Resume.pdf`. Replace that file to update
the download button.

The WhatsApp number lives at the top of `src/data/profile.js` as `whatsappNumber` — digits only,
no `+`, spaces or dashes, or the `wa.me` deep link won't open. The pre-typed greeting sits right
beside it as `whatsappGreeting`. Both feed the floating button, the footer link and the contact
copy.

> **Note on the Projects grid:** the folder-reveal animation lays cards out in a 3 / 2 / 3
> pattern with a gap in the middle, so it expects exactly **8** entries in `projectsData`.
> If you change the count, update `getGridPos()` in `Projects.jsx` to match.

> **Note on stacking order:** the floating button sits at `z-[9990]`, deliberately above all
> page content but below the custom cursor and the preloader (both `z-[9999]`). Keep any new
> overlay below `9990` or it will be covered.

## Contact

- Email: asadr9671@gmail.com
- WhatsApp: [+92 312 4817498](https://wa.me/923124817498)
- GitHub: [Asadr9671](https://github.com/Asadr9671)
- LinkedIn: [asad-asghar-3390d](https://linkedin.com/in/asad-asghar-3390d)
