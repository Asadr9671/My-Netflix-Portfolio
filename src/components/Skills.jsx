import { useEffect, useLayoutEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: 'Languages & Core CS',
    desc: 'Strong fundamentals in C, C++, and Python, backed by data structures, algorithms, OOP and database theory from a rigorous CS curriculum.',
    tag: 'FOUNDATIONS',
    skills: ['C', 'C++', 'Python', 'JavaScript', 'SQL', 'DSA', 'OOP']
  },
  {
    title: 'Frontend & Mobile Development',
    desc: 'Building responsive, interactive interfaces with React.js, Next.js, and Flutter, from 3D landing pages to cross-platform mobile apps.',
    tag: 'UI / INTERACTION',
    skills: ['React.js', 'Next.js', 'Flutter', 'TypeScript', 'HTML', 'CSS']
  },
  {
    title: 'Backend & Databases',
    desc: 'Designing secure REST APIs across MERN stack, Python, and .NET, backed by PostgreSQL, MongoDB, and relational schema architectures.',
    tag: 'ARCHITECTURE',
    skills: ['Node.js', 'Express.js', 'Django', 'FastAPI', '.NET', 'PostgreSQL', 'MongoDB']
  },
  {
    title: 'AI & Machine Learning',
    desc: 'Training and applying machine learning, deep learning and NLP models to produce accurate, context-aware outputs in real applications.',
    tag: 'INTELLIGENCE',
    skills: ['Machine Learning', 'NLP', 'Deep Learning', 'Cosine Similarity']
  },
  {
    title: 'LLM & Generative AI',
    desc: 'Integrating large language models into products through prompt engineering, fine-tuning and local inference workflows.',
    tag: 'GENERATIVE AI',
    skills: ['LLM Integration', 'Prompt Engineering', 'Fine-Tuning', 'Gemini AI', 'Ollama']
  },
  {
    title: 'Tools & Platforms',
    desc: 'Day-to-day engineering toolkit for version control, AI-assisted development, workflow automation and Linux-based environments.',
    tag: 'PRODUCTIVITY',
    skills: ['Git', 'GitHub', 'VS Code', 'Ubuntu', 'n8n', 'Claude', 'Linux', 'Docker', 'Figma', 'CI/CD']
  },
];

const Skills = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const bgRefs = useRef([]);
  const textRefs = useRef([]);
  const carouselRef = useRef(null);
  const scrollRafRef = useRef(null);
  const [activeMobileIdx, setActiveMobileIdx] = useState(0);

  // --- MOBILE ROUND / CYLINDRICAL 3D SCROLL LOGIC ---
  const updateMobileRoundCards = useCallback(() => {
    if (typeof window === 'undefined' || window.innerWidth >= 768 || !carouselRef.current) return;
    const container = carouselRef.current;
    const containerScrollLeft = container.scrollLeft;
    const containerWidth = container.clientWidth;
    const containerCenter = containerScrollLeft + containerWidth / 2;

    let closestIdx = 0;
    let minDistance = Infinity;

    cardsRef.current.forEach((card, i) => {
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
    if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current);
    scrollRafRef.current = requestAnimationFrame(updateMobileRoundCards);
  };

  const scrollToCard = (index) => {
    if (carouselRef.current && cardsRef.current[index]) {
      const container = carouselRef.current;
      const card = cardsRef.current[index];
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
        updateMobileRoundCards();
      } else {
        cardsRef.current.forEach((card) => {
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
      const timer = setTimeout(updateMobileRoundCards, 60);
      return () => {
        window.removeEventListener('resize', onResize);
        clearTimeout(timer);
      };
    }

    return () => window.removeEventListener('resize', onResize);
  }, [updateMobileRoundCards]);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      let mm = gsap.matchMedia();

      // --- DESKTOP 3D CYLINDER PINNED SCROLL ---
      mm.add("(min-width: 768px)", () => {
        const updateCards = (p) => {
          cardsRef.current.forEach((card, i) => {
            if (!card) return;
            const offset = i - p;

            const radius = 1800;
            const angleSpread = 18;

            const angle = offset * angleSpread;
            const rad = (angle * Math.PI) / 180;

            const x = Math.sin(rad) * radius;
            const y = radius - Math.cos(rad) * radius;
            const z = -Math.abs(offset) * 50;

            const scale = Math.max(0.4, 1 - Math.abs(offset) * 0.15);
            const rotateZ = angle;

            const opacity = Math.max(0.1, 1 - Math.abs(offset) * 0.3);
            const zIndex = Math.round(100 - Math.abs(offset) * 10);

            gsap.set(card, {
              x: x,
              y: y,
              z: z,
              scale: scale,
              rotationZ: rotateZ,
              rotationY: 0,
              opacity: opacity,
              zIndex: zIndex,
            });
          });

          bgRefs.current.forEach((bg, i) => {
            if (!bg) return;
            const itemOpacity = Math.max(0, 1 - Math.abs(i - p));
            gsap.set(bg, { opacity: itemOpacity });

            if (textRefs.current[i]) {
              gsap.set(textRefs.current[i], { opacity: itemOpacity });
            }
          });
        };

        updateCards(0);

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "+=500%",
          pin: true,
          scrub: 1,
          onUpdate: (self) => {
            const p = self.progress * (skillCategories.length - 1);
            updateCards(p);
          }
        });
      });

      // --- MOBILE CLEAN PROPS FOR GSAP ---
      mm.add("(max-width: 767px)", () => {
        // Handled by dynamic RAF mobile round view
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full min-h-screen md:h-screen bg-[#0b0b0b] text-white flex flex-col items-center justify-center md:[perspective:1000px] select-none py-16 md:py-0 overflow-hidden"
    >
      {/* Dynamic Netflix Dark Background Vignettes (Desktop) */}
      <div className="hidden md:block">
        {skillCategories.map((_, i) => (
          <div
            key={i}
            ref={(el) => (bgRefs.current[i] = el)}
            className="absolute inset-0 z-0 pointer-events-none opacity-0 bg-gradient-to-tr from-black via-[#140203] to-black"
          />
        ))}
      </div>

      {/* Massive Background Typography (Desktop) */}
      <div className="hidden md:flex absolute inset-0 items-center justify-center z-0 pointer-events-none">
        {skillCategories.map((_, i) => (
          <h1
            key={`text-${i}`}
            ref={(el) => (textRefs.current[i] = el)}
            className="absolute text-[22vw] md:text-[18vw] font-black uppercase text-transparent leading-none tracking-tighter mix-blend-overlay"
            style={{
              WebkitTextStroke: `2px ${i % 2 === 0 ? 'rgba(229,9,20,0.3)' : 'rgba(255,255,255,0.15)'}`,
              opacity: 0
            }}
          >
            SKILLS
          </h1>
        ))}
      </div>

      {/* Mobile Section Header */}
      <div className="md:hidden w-full max-w-7xl px-5 sm:px-8 mb-4 z-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-xl border border-red-600/40 text-[11px] font-mono uppercase tracking-widest text-white shadow-xl mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping"></span>
          <span className="text-red-500 font-bold">EPISODE 03</span>
          <span className="text-white/40">|</span>
          <span>TECH ARSENAL</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          CORE <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-600">CAPABILITIES</span>
        </h2>
        <div className="flex items-center justify-between mt-1">
          <p className="text-xs text-white/50 font-mono">
            // Swipe 3D wheel &bull; {activeMobileIdx + 1} of {skillCategories.length}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => scrollToCard(Math.max(0, activeMobileIdx - 1))}
              disabled={activeMobileIdx === 0}
              aria-label="Previous skill category"
              className="w-7 h-7 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white/70 disabled:opacity-30 active:scale-90 transition-all"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => scrollToCard(Math.min(skillCategories.length - 1, activeMobileIdx + 1))}
              disabled={activeMobileIdx === skillCategories.length - 1}
              aria-label="Next skill category"
              className="w-7 h-7 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white/70 disabled:opacity-30 active:scale-90 transition-all"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Carousel / Round Deck Container */}
      <div
        ref={carouselRef}
        onScroll={handleMobileScroll}
        style={{
          paddingLeft: 'calc(50vw - min(41vw, 175px))',
          paddingRight: 'calc(50vw - min(41vw, 175px))'
        }}
        className="relative w-full md:h-full flex md:items-center md:justify-center z-10 md:[transform-style:preserve-3d] [perspective:1000px] overflow-x-auto md:overflow-visible snap-x snap-mandatory scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] items-center gap-4 md:gap-0 overscroll-x-contain py-6 md:py-0 md:!px-0"
      >
        {skillCategories.map((category, i) => (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            className="md:absolute relative shrink-0 snap-center w-[82vw] sm:w-[350px] md:w-[440px] min-h-[380px] sm:min-h-[420px] md:h-[540px] rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 md:p-10 bg-[#141414]/95 backdrop-blur-2xl border border-white/15 flex flex-col justify-between overflow-hidden group shadow-[0_30px_60px_rgba(0,0,0,0.9)] hover:border-red-600/80 transition-colors duration-300 will-change-transform"
          >
            {/* Inner Red Glossy Reflection */}
            <div className="absolute inset-0 bg-gradient-to-tr from-red-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20" />

            {/* Top Card Metadata */}
            <div className="flex items-center justify-between relative z-10">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-red-500 bg-red-600/10 px-3 py-1 rounded-full border border-red-600/20">
                {category.tag}
              </span>
              <span className="text-xs font-mono text-white/40">
                [ 0{i + 1} / 0{skillCategories.length} ]
              </span>
            </div>

            {/* Middle Title & Description */}
            <div className="space-y-3 sm:space-y-4 relative z-10 my-4 sm:my-auto">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight group-hover:text-red-500 transition-colors duration-300">
                {category.title}
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-white/70 font-light leading-relaxed">
                {category.desc}
              </p>
            </div>

            {/* Bottom Skill Badges */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-3 sm:pt-4 border-t border-white/10 relative z-10">
              {category.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="text-[11px] sm:text-xs font-mono text-white/80 bg-white/5 border border-white/10 px-3 py-1 rounded-full group-hover:border-red-600/30 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Bottom Glow Accent */}
            <div className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-red-600 group-hover:shadow-[0_0_15px_#E50914] transition-all" />
          </div>
        ))}
      </div>

      {/* Mobile Interactive Pagination Dots */}
      <div className="md:hidden flex items-center justify-center gap-2 mt-4 z-20">
        {skillCategories.map((_, idx) => (
          <button
            key={idx}
            onClick={() => scrollToCard(idx)}
            aria-label={`Go to skill category ${idx + 1}`}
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

export default Skills;