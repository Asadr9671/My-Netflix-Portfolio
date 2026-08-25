import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Real project data — live demos verified from resume + GitHub
const projectsData = [
  {
    title: "Dispatch Freight",
    category: "FMCSA Logistics Platform",
    description: "Plans FMCSA-compliant truck routes, enforces Hours-of-Service rules, and generates official Driver's Daily Log PDFs.",
    tags: ["React 19", "Django REST", "ReportLab", "Google Maps"],
    match: "99%",
    episode: "S01 E01",
    year: "2026",
    live: "https://dispatch-freight-chi.vercel.app/"
  },
  {
    title: "AI Career Navigator",
    category: "AI Web Application",
    description: "Analyzes resumes against a target role with multi-dimensional scoring, finds skill gaps, and builds a 12-week learning roadmap.",
    tags: ["Next.js 16", "TypeScript", "Prisma", "Gemini AI"],
    match: "98%",
    episode: "S01 E02",
    year: "2026",
    live: "https://ai-career-navigator-official.vercel.app/"
  },
  {
    title: "AI AlgoQuest",
    category: "Algorithm Visualizer",
    description: "Gamified visualizer for 7 AI search algorithms — BFS, DFS, A*, Minimax, CSP and K-Means — in a procedural dungeon with live stats.",
    tags: ["React.js", "JavaScript", "A* Search", "Minimax"],
    match: "97%",
    episode: "S01 E03",
    year: "2025",
    live: "https://aialgoquest.lovable.app"
  },
  {
    title: "Dynamic Wumpus Logic Agent",
    category: "Knowledge-Based AI",
    description: "Logic-driven agent that explores a dynamic Wumpus World, inferring safe moves from percepts using propositional reasoning.",
    tags: ["Propositional Logic", "AI Agents", "React", "JavaScript"],
    match: "96%",
    episode: "S01 E04",
    year: "2025",
    live: "https://dynamic-wumpus-logic-agent-flame.vercel.app/",
    repo: "https://github.com/Asadr9671/Dynamic-Wumpus-Logic-Agent"
  },
  {
    title: "NLP Chatbot Engine",
    category: "CodeAlpha Internship",
    description: "Context-aware conversational bot built with Python and NLP, using cosine similarity retrieval to return accurate responses.",
    tags: ["Python", "NLP", "Cosine Similarity", "REST API"],
    match: "95%",
    episode: "S01 E05",
    year: "2025"
  },
  {
    title: "AI Language Toolkit",
    category: "CodeAlpha Internship",
    description: "Language processing tool exposing NLP capabilities through REST endpoints for text understanding and transformation.",
    tags: ["Python", "NLP", "REST APIs", "Flask"],
    match: "94%",
    episode: "S01 E06",
    year: "2025"
  },
  {
    title: "AI Internship Capstone",
    category: "CodeAlpha Internship",
    description: "Third deployed AI system from the CodeAlpha remote internship, recognized with a Letter of Recommendation for delivery quality.",
    tags: ["Python", "Machine Learning", "REST APIs"],
    match: "93%",
    episode: "S01 E07",
    year: "2025"
  },
  {
    title: "Netflix Portfolio",
    category: "UI / UX & Animation",
    description: "This site — a cinematic dark-studio portfolio driven by GSAP ScrollTrigger physics, 3D card tilts and a fully responsive layout.",
    tags: ["React", "GSAP", "Tailwind CSS", "Framer Motion"],
    match: "100%",
    episode: "S01 E08",
    year: "2026",
    live: "https://asad-asgharportfolio.vercel.app/"
  }
];

// Renders the card as an external link when a live demo exists, else a plain div
const CardShell = ({ project, className, children }) =>
  project.live ? (
    <a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.title} — open live demo in a new tab`}
      className={className}
    >
      {children}
    </a>
  ) : (
    <div className={className}>{children}</div>
  );

const Projects = () => {
  const containerRef = useRef(null);
  const folderBackRef = useRef(null);
  const folderFrontRef = useRef(null);
  const cardsRef = useRef([]);
  const mobileCarouselRef = useRef(null);
  const mobileCardsRef = useRef([]);
  const mobileScrollRafRef = useRef(null);
  const [activeMobileIdx, setActiveMobileIdx] = useState(0);

  // --- MOBILE ROUND / CYLINDRICAL 3D SCROLL LOGIC ---
  const updateMobileProjects = useCallback(() => {
    if (typeof window === 'undefined' || window.innerWidth >= 768 || !mobileCarouselRef.current) return;
    const container = mobileCarouselRef.current;
    const containerScrollLeft = container.scrollLeft;
    const containerWidth = container.clientWidth;
    const containerCenter = containerScrollLeft + containerWidth / 2;

    let closestIdx = 0;
    let minDistance = Infinity;

    mobileCardsRef.current.forEach((card, i) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distFromCenter = cardCenter - containerCenter;

      if (Math.abs(distFromCenter) < minDistance) {
        minDistance = Math.abs(distFromCenter);
        closestIdx = i;
      }

      const cardWidth = card.offsetWidth || 280;
      // Normalized offset: 0 is center, -1 is left neighbor, +1 is right neighbor
      const offset = distFromCenter / (cardWidth * 0.88);
      const clampedOffset = Math.max(-2.2, Math.min(2.2, offset));
      const absOffset = Math.abs(clampedOffset);

      // Round 3D Cylindrical Parameters (Natural responsive curves)
      const rotateY = clampedOffset * 22; // Curved inward rotation around vertical axis
      const rotateZ = clampedOffset * 1.2; // Curved wheel tilt
      const translateY = absOffset * absOffset * 5; // Natural arc trajectory dip
      const translateZ = -absOffset * 40; // Recede in 3D depth along cylinder curve
      const scale = Math.max(0.86, 1 - absOffset * 0.1);
      const opacity = Math.max(0.45, 1 - absOffset * 0.35);
      const zIndex = Math.round(50 - absOffset * 10);

      card.style.transform = `perspective(850px) translate3d(0, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`;
      card.style.opacity = `${opacity}`;
      card.style.zIndex = `${zIndex}`;
    });

    setActiveMobileIdx(closestIdx);
  }, []);

  const handleMobileScroll = () => {
    if (window.innerWidth >= 768) return;
    if (mobileScrollRafRef.current) cancelAnimationFrame(mobileScrollRafRef.current);
    mobileScrollRafRef.current = requestAnimationFrame(updateMobileProjects);
  };

  const scrollToProject = (index) => {
    if (mobileCarouselRef.current && mobileCardsRef.current[index]) {
      const container = mobileCarouselRef.current;
      const card = mobileCardsRef.current[index];
      const targetLeft = card.offsetLeft - (container.offsetWidth - card.offsetWidth) / 2;
      container.scrollTo({
        left: targetLeft,
        behavior: 'smooth'
      });
    }
  };

  // Initialize and clean up mobile round cards on resize / viewport change
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 768) {
        updateMobileProjects();
      } else {
        mobileCardsRef.current.forEach((card) => {
          if (card) {
            card.style.transform = '';
            card.style.opacity = '';
            card.style.zIndex = '';
          }
        });
      }
    };

    window.addEventListener('resize', onResize);
    if (window.innerWidth < 768) {
      const timer = setTimeout(updateMobileProjects, 60);
      return () => {
        window.removeEventListener('resize', onResize);
        clearTimeout(timer);
      };
    }

    return () => window.removeEventListener('resize', onResize);
  }, [updateMobileProjects]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      let mm = gsap.matchMedia();

      // --- DESKTOP 3D FOLDER + GRID SPREAD ---
      mm.add("(min-width: 768px)", () => {
        // Set initial origins (Centered in viewport)
        if (folderBackRef.current && folderFrontRef.current) {
          gsap.set([folderBackRef.current, folderFrontRef.current], { 
            xPercent: -50, 
            yPercent: -50 
          });
          gsap.set(folderFrontRef.current, { transformOrigin: "bottom center" });
        }

        const getGridPos = (index) => {
          let row, col;
          if (index < 3) { row = 0; col = index; }
          else if (index === 3) { row = 1; col = 0; }
          else if (index === 4) { row = 1; col = 2; }
          else { row = 2; col = index - 5; }
          return { row, col };
        };

        cardsRef.current.forEach((card) => {
          if (!card) return;
          gsap.set(card, {
            xPercent: -50,
            yPercent: -50,
            rotation: gsap.utils.random(-6, 6),
            scale: 0.85,
            x: 0,
            y: 0,
          });
        });

        let floatTween;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 50%", 
            end: "bottom 50%",
            toggleActions: "play reverse play reverse",
            onEnter: () => { if (floatTween) floatTween.kill(); },
            onEnterBack: () => { if (floatTween) floatTween.kill(); },
            onLeave: () => { if (floatTween) floatTween.kill(); },
            onLeaveBack: () => { if (floatTween) floatTween.kill(); }
          },
          onComplete: () => {
            floatTween = gsap.to(cardsRef.current, {
              y: "+=12",
              rotation: "+=1",
              duration: 3.5,
              yoyo: true,
              repeat: -1,
              ease: "sine.inOut",
              stagger: { amount: 1.5, from: "random" }
            });
          }
        });

        // 1. Folder opens with smooth rotation
        if (folderFrontRef.current) {
          tl.to(folderFrontRef.current, {
            rotationX: -130,
            duration: 1.2,
            ease: "power3.inOut"
          });
        }

        // 2. Cards rise up collectively
        tl.to(cardsRef.current, {
          y: -140,
          scale: 0.9,
          zIndex: 70,
          duration: 0.6,
          stagger: 0.04,
          ease: "back.out(1.2)"
        }, "-=0.6");

        // 3. Cards spread out into an ultra-clean blockbuster grid layout
        tl.to(cardsRef.current, {
          x: (i) => {
            const w = Math.max(...cardsRef.current.map(c => c?.offsetWidth || 0)) || 360;
            const gap = 40;
            const { col } = getGridPos(i);
            return (col - 1) * (w + gap);
          },
          y: (i) => {
            const h = Math.max(...cardsRef.current.map(c => c?.offsetHeight || 0)) || 240;
            const gap = 40;
            const { row } = getGridPos(i);
            return (row - 1) * (h + gap);
          },
          rotation: () => gsap.utils.random(-3, 3),
          scale: 1,
          duration: 1.4,
          stagger: { amount: 0.4, from: "center" },
          ease: "expo.out"
        }, "-=0.2");
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={containerRef} className="bg-[#0b0b0b] min-h-[100svh] md:min-h-[170vh] relative font-sans overflow-x-clip text-white w-full flex flex-col items-center justify-center py-16 md:py-40 select-none">
      
      {/* Background Netflix Cinematic Title Watermark */}
      <div className="absolute top-10 left-0 w-full flex items-start justify-center pointer-events-none z-0">
        <h1 className="text-[14vw] sm:text-[17vw] md:text-[20vw] font-black text-white/[0.03] tracking-tighter leading-none whitespace-nowrap uppercase">
          ORIGINALS
        </h1>
      </div>

      {/* Ambient Crimson Glow behind folder */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55vw] h-[55vw] bg-red-600/15 rounded-full blur-[160px] pointer-events-none z-0" />

      {/* Mobile Section Header */}
      <div className="md:hidden w-full max-w-7xl px-5 sm:px-8 mb-4 z-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-xl border border-red-600/40 text-[11px] font-mono uppercase tracking-widest text-white shadow-xl mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping"></span>
          <span className="text-red-500 font-bold">EPISODE 04</span>
          <span className="text-white/40">|</span>
          <span>ORIGINALS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          FEATURED <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-600">PROJECTS</span>
        </h2>
        <div className="flex items-center justify-between mt-1">
          <p className="text-xs text-white/50 font-mono">
            // Swipe 3D wheel &bull; {activeMobileIdx + 1} of {projectsData.length}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => scrollToProject(Math.max(0, activeMobileIdx - 1))}
              disabled={activeMobileIdx === 0}
              aria-label="Previous project"
              className="w-7 h-7 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white/70 disabled:opacity-30 active:scale-90 transition-all"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => scrollToProject(Math.min(projectsData.length - 1, activeMobileIdx + 1))}
              disabled={activeMobileIdx === projectsData.length - 1}
              aria-label="Next project"
              className="w-7 h-7 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white/70 disabled:opacity-30 active:scale-90 transition-all"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Main Perspective Container */}
      <div className="hidden md:flex mt-12 relative w-full max-w-7xl h-full items-center justify-center perspective-[2000px] z-10">
        
        {/* Origin Container */}
        <div className="relative w-0 h-0 transform-style-3d">
          
          {/* Folder Back */}
          <div 
            ref={folderBackRef}
            className="absolute w-[85vw] md:w-[32vw] max-w-[380px] aspect-video bg-[#141414] rounded-[24px] border border-red-600/40 shadow-[0_20px_50px_rgba(229,9,20,0.25)] flex items-center justify-center"
            style={{ zIndex: 5 }}
          >
            <div className="absolute -top-6 left-6 w-32 h-8 bg-[#1f1f1f] rounded-t-xl border-t border-red-600/30" />
            <div className="relative z-10 text-red-600 font-mono font-black text-2xl tracking-widest uppercase opacity-60">
              ARCHIVE_SLOTS
            </div>
          </div>

          {/* Desktop Project Cards */}
          {projectsData.map((project, i) => (
            <div 
              key={i}
              ref={el => cardsRef.current[i] = el}
              className="absolute w-[80vw] md:w-[33vw] max-w-[380px] aspect-[16/10] will-change-transform"
              style={{ zIndex: 10 + i }}
            >
              <CardShell
                project={project}
                className="w-full h-full rounded-[24px] overflow-hidden border border-white/15 bg-[#141414]/95 backdrop-blur-2xl shadow-[0_25px_50px_rgba(0,0,0,0.9)] transition-all duration-500 group hover:scale-[1.04] hover:border-red-600 hover:shadow-[0_35px_80px_rgba(229,9,20,0.35)] hover:-translate-y-2 cursor-pointer relative z-10 p-7 flex flex-col justify-between"
              >

                {/* Top Card Header */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-red-500 bg-red-600/10 px-3 py-1 rounded-full border border-red-600/20">
                    {project.episode}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-red-400 font-bold">{project.match} Match</span>
                    {project.live ? (
                      <span className="text-[10px] font-mono font-bold border border-red-600/50 bg-red-600/15 px-2 py-0.5 rounded-full text-red-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                        LIVE
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono border border-white/30 px-2 py-0.5 rounded-full text-white/70">HD</span>
                    )}
                  </div>
                </div>

                {/* Middle Title & Description */}
                <div className="space-y-2 my-auto">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-white/40 flex items-center gap-2">
                    <span>{project.category}</span>
                    <span className="text-white/20">•</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="text-2xl font-black text-white tracking-tight group-hover:text-red-500 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-xs text-white/70 font-light leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>

                {/* Bottom Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[10px] font-mono text-white/70 bg-white/5 px-2.5 py-0.5 rounded-full group-hover:border-red-600/30 transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover affordance: "Watch Live" pill for linked projects */}
                {project.live && (
                  <div className="absolute bottom-6 right-6 flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-red-400 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
                    Watch Live
                    <svg className="w-3 h-3 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9m8 0v8" />
                    </svg>
                  </div>
                )}

                {/* Red Glowing Corner Accent */}
                <div className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-red-600 transition-all group-hover:opacity-0" />
              </CardShell>
            </div>
          ))}

          {/* Folder Front Flap */}
          <div 
            ref={folderFrontRef}
            className="absolute w-[85vw] md:w-[32vw] max-w-[380px] aspect-video pointer-events-none will-change-transform"
            style={{ zIndex: 60 }}
          >
            <div className="absolute bottom-0 w-full h-[85%] bg-[#1c1c1c] rounded-b-[24px] rounded-t-md shadow-[0_-5px_20px_rgba(0,0,0,0.8)] flex flex-col justify-end p-6 border-t border-red-600/40">
              <div className="w-20 h-1.5 bg-white/20 rounded-full mx-auto mb-2" />
            </div>
          </div>

        </div>
      </div>

      {/* Mobile Touch Round 3D Carousel */}
      <div 
        ref={mobileCarouselRef}
        onScroll={handleMobileScroll}
        style={{
          paddingLeft: 'calc(50vw - min(41vw, 175px))',
          paddingRight: 'calc(50vw - min(41vw, 175px))'
        }}
        className="md:hidden w-full flex items-stretch gap-4 z-20 snap-x snap-mandatory overflow-x-auto overscroll-x-contain py-6 scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] [perspective:1000px] [transform-style:preserve-3d]"
      >
        {projectsData.map((project, i) => (
          <div 
            key={`mob-${i}`}
            ref={el => mobileCardsRef.current[i] = el}
            className="shrink-0 w-[82vw] sm:w-[350px] min-h-[350px] snap-center relative z-10 flex flex-col will-change-transform"
          >
            <CardShell
              project={project}
              className="w-full h-full rounded-[24px] overflow-hidden border border-white/15 bg-[#141414]/95 backdrop-blur-2xl p-6 flex flex-col justify-between shadow-[0_20px_40px_rgba(0,0,0,0.9)] active:border-red-600/60 transition-colors duration-300"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold tracking-widest text-red-500 bg-red-600/10 px-3 py-1 rounded-full border border-red-600/20">
                  {project.episode}
                </span>
                {project.live ? (
                  <span className="text-[10px] font-mono font-bold border border-red-600/50 bg-red-600/15 px-2.5 py-0.5 rounded-full text-red-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                    LIVE
                  </span>
                ) : (
                  <span className="text-xs font-mono text-red-400 font-bold">{project.match} Match</span>
                )}
              </div>

              <div className="space-y-2 my-auto py-3">
                <div className="text-[10px] font-mono uppercase tracking-widest text-white/40 flex items-center gap-2">
                  <span>{project.category}</span>
                  <span className="text-white/20">•</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="text-xl font-black text-white">{project.title}</h3>
                <p className="text-xs text-white/70 font-light line-clamp-3 leading-relaxed">{project.description}</p>
              </div>

              <div className="flex flex-col gap-3 pt-3 border-t border-white/10">
                <div className="flex flex-wrap items-center gap-1.5">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[10px] font-mono text-white/60 bg-white/5 px-2.5 py-0.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                {project.live && (
                  <div className="w-full py-2.5 rounded-full bg-red-600/15 border border-red-600/40 text-red-400 text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 mt-1 active:bg-red-600 active:text-white transition-colors">
                    Watch Live Demo
                    <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9m8 0v8" />
                    </svg>
                  </div>
                )}
              </div>
            </CardShell>
          </div>
        ))}
      </div>

      {/* Mobile Interactive Pagination Dots */}
      <div className="md:hidden flex items-center justify-center gap-2 mt-4 z-20">
        {projectsData.map((_, idx) => (
          <button
            key={idx}
            onClick={() => scrollToProject(idx)}
            aria-label={`Go to project ${idx + 1}`}
            className={`transition-all duration-300 rounded-full ${
              activeMobileIdx === idx
                ? 'w-6 h-2 bg-red-600 shadow-[0_0_10px_#E50914]'
                : 'w-2 h-2 bg-white/20 hover:bg-white/40'
            }`}
          />
        ))}
      </div>

    </section>
  );
};

export default Projects;