import { useLayoutEffect, useRef, useState } from 'react';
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
  const [activeMobileIdx, setActiveMobileIdx] = useState(0);

  const handleMobileScroll = (e) => {
    if (window.innerWidth >= 769) return;
    const container = e.target;
    const scrollLeft = container.scrollLeft;
    const cardWidth = container.offsetWidth * 0.84 + 16;
    const newIdx = Math.round(scrollLeft / cardWidth);
    if (newIdx !== activeMobileIdx && newIdx >= 0 && newIdx < skillCategories.length) {
      setActiveMobileIdx(newIdx);
    }
  };

  const scrollToCard = (index) => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.offsetWidth * 0.84 + 16;
      carouselRef.current.scrollTo({
        left: index * cardWidth,
        behavior: 'smooth'
      });
      setActiveMobileIdx(index);
    }
  };

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      let mm = gsap.matchMedia();

      // --- DESKTOP 3D CYLINDER PINNED SCROLL ---
      mm.add("(min-width: 769px)", () => {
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

      // --- MOBILE CLEAN PROPS ---
      mm.add("(max-width: 768px)", () => {
        cardsRef.current.forEach((card) => {
          if (card) {
            gsap.set(card, { clearProps: "all" });
          }
        });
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
      <div className="md:hidden w-full max-w-7xl px-5 sm:px-8 mb-6 z-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/80 backdrop-blur-xl border border-red-600/40 text-[11px] font-mono uppercase tracking-widest text-white shadow-xl mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping"></span>
          <span className="text-red-500 font-bold">EPISODE 03</span>
          <span className="text-white/40">|</span>
          <span>TECH ARSENAL</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          CORE <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-600">CAPABILITIES</span>
        </h2>
        <p className="text-xs text-white/50 font-mono mt-1">
          // Swipe to explore categories &bull; {activeMobileIdx + 1} of {skillCategories.length}
        </p>
      </div>

      {/* Carousel / Deck Container */}
      <div
        ref={carouselRef}
        onScroll={handleMobileScroll}
        className="relative w-full md:h-full flex md:items-center md:justify-center z-10 md:[transform-style:preserve-3d] overflow-x-auto md:overflow-visible snap-x snap-mandatory scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] items-center px-5 sm:px-8 md:px-0 gap-4 md:gap-0 overscroll-x-contain py-2 md:py-0"
      >
        {skillCategories.map((category, i) => (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            className="md:absolute relative shrink-0 snap-center w-[84vw] sm:w-[360px] md:w-[440px] min-h-[380px] sm:min-h-[420px] md:h-[540px] rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 md:p-10 bg-[#141414]/95 backdrop-blur-2xl border border-white/15 flex flex-col justify-between overflow-hidden group shadow-[0_30px_60px_rgba(0,0,0,0.9)] hover:border-red-600/80 transition-colors duration-500"
          >
            {/* Inner Red Glossy Reflection */}
            <div className="absolute inset-0 bg-gradient-to-tr from-red-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20" />

            {/* Top Card Metadata */}
            <div className="flex items-center justify-between relative z-10">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-red-500 bg-red-600/10 px-3 py-1 rounded border border-red-600/20">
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
                  className="text-[11px] sm:text-xs font-mono text-white/80 bg-white/5 border border-white/10 px-2.5 sm:px-3 py-1 rounded group-hover:border-red-600/30 transition-colors"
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
      <div className="md:hidden flex items-center justify-center gap-2 mt-6 z-20">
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