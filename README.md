# 🎬 Asad Asghar | Netflix-Style Cinematic Portfolio

A high-performance, cinematic personal developer portfolio themed after the Netflix streaming experience. Built with **React 19**, **Tailwind CSS v4**, **GSAP**, and **Framer Motion**, featuring 3D scroll physics, interactive bento grids, and responsive 3D cylindrical mobile carousel views.

[![Live Demo](https://img.shields.io/badge/Live-Demo-E50914?style=for-the-badge&logo=vercel&logoColor=white)](https://asad-asgharportfolio.vercel.app/)
[![React 19](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](https://greensock.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)](https://www.framer.com/motion/)

> **About the Creator**: **Asad Asghar** — AI & Full-Stack Developer · Final-year BS Computer Science @ FAST-NUCES · Faisalabad, Pakistan.

---

## 🌟 Highlights & Key Features

- **Cinematic Preloader & Custom Spotlight Cursor**: High-fidelity Netflix audio/visual preloader with a global cursor spotlight effect.
- **3D Mobile Round Wheel Carousel**: Skills and Projects sections feature a custom 3D cylindrical side-scrolling arc on mobile viewports with real-time perspective depth, responsive snapping, and zero-lag tracking.
- **Desktop 3D Cylinder & Folder Reveal**: Desktop GSAP ScrollTrigger physics including 3D cylindrical skill inspection and a 3D folder flap project archive spread.
- **Bento Grid Spotlight**: Mouse-tracking magnetic spotlights with real-time radial glow across bento cards.
- **Compact & Seamless Contact**: Streamlined direct contact form with mailto integration and an always-available floating WhatsApp quick-chat widget.

## 📺 Sections

| Section | Episode | Description |
|---|---|---|
| **Hero** | Intro | Name, role, live badges, developer poster with 3D tilt, and direct resume download |
| **About** | EP 01 | Bio, CodeAlpha AI internship milestones, credential links, and production tech stack |
| **Expertise** | EP 02 | Four core engineering competencies as sticky stacked gradient cards |
| **Skills** | EP 03 | Six tech categories rendered in a 3D cylinder (Desktop) / 3D wheel carousel (Mobile) |
| **Projects** | EP 04 | Eight flagship systems in an animated 3D folder spread with live deployment links |
| **Contact** | EP 05 | Compact contact terminal with email integration |
| **WhatsApp Button** | Utility | Always-on shortcut to a direct WhatsApp chat with pre-filled greeting |

## 🚀 Featured Projects

- **[Netflix Portfolio](https://asad-asgharportfolio.vercel.app/)** — Cinematic dark-studio portfolio with GSAP 3D ScrollTrigger physics, 3D mobile reels, and interactive bento grids. *(React 19, GSAP, Tailwind CSS, Framer Motion)*
- **[Dispatch Freight](https://dispatch-freight-chi.vercel.app/)** — FMCSA truck routing + Hours-of-Service compliance with PDF daily logs. *(React 19, Django REST, ReportLab, Google Maps)*
- **[AI Career Navigator](https://ai-career-navigator-official.vercel.app/)** — Resume-vs-role scoring, skill-gap detection, and 12-week roadmap generation. *(Next.js 16, TypeScript, Prisma, Gemini AI)*
- **[AI AlgoQuest](https://aialgoquest.lovable.app)** — Gamified visualizer for 7 AI search algorithms. *(React.js, JavaScript, A\* Search, Minimax)*
- **[Dynamic Wumpus Logic Agent](https://dynamic-wumpus-logic-agent-flame.vercel.app/)** — Knowledge-based agent exploring dynamic environments with propositional logic. *([GitHub Repo](https://github.com/Asadr9671/Dynamic-Wumpus-Logic-Agent))*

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
