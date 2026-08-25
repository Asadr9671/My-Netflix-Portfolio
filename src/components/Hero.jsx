import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import pictureImg from '../assets/Portfolio/picture.jpg';
import { profile, contactInfo, credentials } from '../data/profile';

const Hero = () => {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const contentRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const developerRoles = [
    'FEATURE FILM // AI & FULL-STACK DEVELOPER',
    'ORIGINAL SERIES // NLP & LLM ENGINEERING',
    'BLOCKBUSTER // PYTHON & DJANGO SYSTEMS',
    'ACCLAIMED // MACHINE LEARNING SPECIALIST'
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const content = contentRef.current;
    if (!section || !card || !content) return;

    // --- GSAP CINEMATIC ENTRANCE ANIMATION ---
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.fromTo(
      section.querySelector('header'),
      { y: -60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 }
    )
      .fromTo(
        content.querySelectorAll('.hero-anim-item'),
        { y: 40, opacity: 0, filter: "blur(8px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1, stagger: 0.1 },
        "-=0.7"
      )
      .fromTo(
        card,
        { scale: 0.8, opacity: 0, rotationY: 25, rotationX: -10 },
        { scale: 1, opacity: 1, rotationY: 0, rotationX: 0, duration: 1.2, ease: "back.out(1.2)" },
        "-=0.8"
      );

    // --- CARD 3D PERSPECTIVE ON MOUSE MOVE ---
    const xTilt = gsap.quickTo(card, "rotationY", { duration: 0.4, ease: "power3.out" });
    const yTilt = gsap.quickTo(card, "rotationX", { duration: 0.4, ease: "power3.out" });
    const glareX = glareRef.current ? gsap.quickTo(glareRef.current, "x", { duration: 0.3, ease: "power2.out" }) : null;
    const glareY = glareRef.current ? gsap.quickTo(glareRef.current, "y", { duration: 0.3, ease: "power2.out" }) : null;

    const handleMouseMove = (e) => {
      if (window.innerWidth < 1024) return;
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const cardRect = card.getBoundingClientRect();
      const cardCenterX = cardRect.left + cardRect.width / 2 - rect.left;
      const cardCenterY = cardRect.top + cardRect.height / 2 - rect.top;

      const rotateX = -((y - cardCenterY) / (cardRect.height / 2)) * 14;
      const rotateY = ((x - cardCenterX) / (cardRect.width / 2)) * 14;

      xTilt(rotateY);
      yTilt(rotateX);

      if (glareX && glareY) {
        glareX((x - cardRect.left) - cardRect.width / 2);
        glareY((y - cardRect.top) - cardRect.height / 2);
      }
    };

    const handleMouseLeave = () => {
      xTilt(0);
      yTilt(0);
    };

    section.addEventListener("mousemove", handleMouseMove);
    section.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full min-h-[100svh] lg:min-h-screen bg-[#050505] flex flex-col justify-between select-none overflow-x-clip"
    >
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 35s linear infinite;
        }
      `}</style>

      {/* 1. Cinematic Background Gradient & Marquee */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/90 to-[#050505] z-0 pointer-events-none">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden opacity-10">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...developerRoles, ...developerRoles].map((role, idx) => (
              <span key={idx} className="text-[14vw] font-black text-red-600 mx-8 uppercase tracking-tighter">
                {role} &bull;
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* --- NETFLIX-THEMED DEVELOPER NAVBAR --- */}
      <header className="sticky lg:absolute top-0 left-0 z-50 w-full bg-[#050505]/80 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none border-b border-white/5 lg:border-none">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 py-4 lg:py-6 flex items-center justify-between">
          <a href="#home" className="text-2xl font-black text-red-600 tracking-tighter flex items-center gap-1.5 drop-shadow-[0_2px_15px_rgba(229,9,20,0.9)]">
            ASAD<span className="w-1.5 h-1.5 rounded-full bg-white inline-block"></span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-mono uppercase tracking-widest text-white/80">
            <a href="#home" className="hover:text-red-500 transition-colors">Home</a>
            <a href="#about" className="hover:text-red-500 transition-colors">About</a>
            <a href="#expertise" className="hover:text-red-500 transition-colors">Expertise</a>
            <a href="#skills" className="hover:text-red-500 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-red-500 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-red-500 transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${contactInfo.email}?subject=${encodeURIComponent('Opportunity for Asad Asghar')}`}
              className="px-5 sm:px-6 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_0_20px_rgba(229,9,20,0.6)] hover:scale-105 active:scale-95"
            >
              Hire Me
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2.5 rounded-full bg-white/5 border border-white/10 text-white hover:text-red-500 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden bg-[#0a0a0a]/95 backdrop-blur-2xl border-b border-white/10 px-6 py-4 flex flex-col gap-3 text-xs font-mono uppercase tracking-widest text-white/80 animate-in fade-in slide-in-from-top-2 duration-200">
            <a href="#home" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-red-500 border-b border-white/5">Home</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-red-500 border-b border-white/5">About</a>
            <a href="#expertise" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-red-500 border-b border-white/5">Expertise</a>
            <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-red-500 border-b border-white/5">Skills</a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-red-500 border-b border-white/5">Projects</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-red-500">Contact</a>
          </nav>
        )}
      </header>

      {/* 2. Main Content Layer */}
      <div ref={contentRef} className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-12 flex-1 flex flex-col justify-between pt-6 lg:pt-24 pb-6 lg:pb-8">

        {/* Top Netflix Cinematic Badge */}
        <div className="hero-anim-item flex items-center justify-between w-full mb-4 lg:mb-2">
          <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-black/80 backdrop-blur-2xl border border-red-600/40 text-[10px] sm:text-xs font-mono uppercase tracking-widest text-white shadow-2xl">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
            <span className="text-red-500 font-bold tracking-wider">AI DEVELOPER SERIES</span>
            <span className="text-white/40">|</span>
            <span className="text-white/80">SEASONS 2022 - 2026</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-white/50 tracking-wider">
            <span className="px-3 py-0.5 border border-white/20 rounded-full bg-black/40">FULL-STACK 4K</span>
            <span className="px-3 py-0.5 border border-white/20 rounded-full bg-black/40">AI / ML</span>
          </div>
        </div>

        {/* Main Center Cinematic Stage Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 my-auto py-4">

          {/* Left Side: Developer Story & Description */}
          <div className="lg:col-span-5 flex flex-col items-start space-y-3.5 lg:space-y-4 text-left">

            <div className="hero-anim-item flex items-center gap-2.5">
              <span className="px-3 py-0.5 bg-red-600 text-white font-black text-[10px] sm:text-xs rounded-full tracking-widest shadow-[0_0_20px_rgba(229,9,20,0.8)] animate-pulse">FINAL YEAR</span>
              <span className="text-white/80 text-[10px] sm:text-xs font-mono tracking-widest uppercase">{profile.role}</span>
            </div>

            <h1 className="hero-anim-item text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-black tracking-tighter text-white leading-[0.95] drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)]">
              ASAD <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-600 to-red-700 drop-shadow-[0_0_35px_rgba(220,38,38,0.5)]">
                ASGHAR
              </span>
            </h1>

            <div className="hero-anim-item flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-mono text-red-400 font-bold">
              <span className="px-2.5 py-0.5 bg-red-500/10 border border-red-500/30 rounded-full text-red-500 text-[11px]">AI Intern @ CodeAlpha</span>
              <span className="text-white/40">•</span>
              <span className="text-[11px]">Python • React • Django</span>
              <span className="text-white/40 hidden sm:inline">•</span>
              <span className="text-white/70 text-[11px] hidden sm:inline">NLP &amp; LLMs</span>
            </div>

            <p className="hero-anim-item text-xs sm:text-sm text-white/80 font-light leading-relaxed max-w-md drop-shadow">
              Final-year {profile.university} Computer Science student building intelligent,
              secure systems | from FMCSA-compliant logistics platforms to
              resume-analyzing AI agents.
            </p>

            {/* Action Button Set */}
            <div className="hero-anim-item flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="#projects"
                className="px-5 sm:px-6 py-2.5 sm:py-3 bg-white text-black font-bold text-xs uppercase tracking-widest rounded-full hover:bg-red-600 hover:text-white transition-all duration-300 shadow-[0_10px_35px_rgba(255,255,255,0.3)] flex items-center gap-2 hover:scale-105 active:scale-95"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                View Projects
              </a>
              <a
                href={contactInfo.resume}
                download="Asad-Asghar-Resume.pdf"
                className="px-5 sm:px-6 py-2.5 sm:py-3 bg-red-600 text-white font-bold text-xs uppercase tracking-widest rounded-full hover:bg-red-700 transition-all duration-300 shadow-[0_0_25px_rgba(229,9,20,0.6)] flex items-center gap-2 hover:scale-105 active:scale-95"
              >
                <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16" />
                </svg>
                Resume
              </a>
              <a
                href="#contact"
                className="px-5 sm:px-6 py-2.5 sm:py-3 bg-neutral-900/80 text-white border border-white/20 font-bold text-xs uppercase tracking-widest rounded-full hover:bg-neutral-800 transition-all duration-300 shadow-xl backdrop-blur-md flex items-center gap-2 hover:scale-105 active:scale-95"
              >
                <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                Contact
              </a>
            </div>
          </div>

          {/* Center: Interactive 3D Holographic Tilt Developer Poster Frame */}
          <div className="lg:col-span-4 flex justify-center perspective-[1200px] my-2 lg:my-0">
            <div
              ref={cardRef}
              className="relative group transform-gpu transition-transform duration-100 ease-out will-change-transform max-w-[280px] sm:max-w-[300px] lg:max-w-[320px] w-full"
            >
              {/* Cinematic Red Neon Back Glow */}
              <div className="absolute -inset-3 bg-gradient-to-r from-red-600/70 via-rose-600/40 to-purple-600/20 rounded-3xl blur-2xl opacity-80 group-hover:opacity-100 animate-pulse duration-1000"></div>

              {/* Poster Card with Glossy Sheen */}
              <div className="relative w-full p-2.5 sm:p-3.5 bg-[#141414]/90 backdrop-blur-2xl rounded-2xl border border-red-600/40 shadow-[0_30px_70px_rgba(0,0,0,0.95)] overflow-hidden">

                {/* Dynamic Specular Glare Layer */}
                <div
                  ref={glareRef}
                  className="absolute inset-[-50%] w-[200%] h-[200%] bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none transform-gpu z-40"
                ></div>

                {/* Netflix Series Tag */}
                <div className="absolute top-5 left-5 z-30 px-2.5 py-0.5 bg-red-600 text-white font-mono text-[9px] sm:text-[10px] font-bold tracking-widest rounded shadow-xl">
                  FEATURED DEV
                </div>

                <img
                  src={pictureImg}
                  alt={`${profile.fullName} — ${profile.role}`}
                  className="w-full h-[260px] sm:h-[300px] lg:h-[320px] xl:h-[350px] object-cover object-top rounded-xl filter contrast-110 brightness-105 group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Right Side: Education & Credentials */}
          <div className="hero-anim-item lg:col-span-3 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 sm:gap-4 text-left lg:text-right w-full">
            <div className="p-4 sm:p-4.5 bg-black/80 backdrop-blur-2xl border border-white/15 rounded-xl shadow-2xl w-full max-w-none sm:max-w-xs">
              <h3 className="text-[11px] font-mono uppercase tracking-widest text-red-500 font-bold mb-1.5">Education</h3>
              <p className="text-[11px] sm:text-xs text-white/80 leading-relaxed font-light">
                {profile.degree} at <span className="text-white font-semibold">{profile.university}</span>,
                {' '}{profile.location}. {profile.studyPeriod}.
              </p>
            </div>

            <div className="p-4 sm:p-4.5 bg-black/80 backdrop-blur-2xl border border-white/15 rounded-xl shadow-2xl w-full max-w-none sm:max-w-xs">
              <h3 className="text-[11px] font-mono uppercase tracking-widest text-red-500 font-bold mb-2">Credentials</h3>
              <div className="flex flex-col gap-1.5">
                {credentials.map((c, idx) => (
                  <a
                    key={idx}
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group text-[11px] text-white/75 hover:text-red-400 transition-colors font-light leading-snug flex items-start lg:justify-end gap-1.5"
                  >
                    <span className="lg:order-2 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">&#8599;</span>
                    <span className="lg:order-1">{c.title} - <span className="text-white/50">{c.issuer}</span></span>
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Cinematic Ticker - Encircled section guaranteed visible */}
        <div className="hero-anim-item pt-3 sm:pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] sm:text-xs font-mono text-white/60 tracking-widest uppercase">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
            <span>{profile.location}</span>
          </div>
          <span className="text-center text-red-400/90 font-semibold">[ AVAILABLE FOR GRAD &amp; INTERN ROLES ]</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;