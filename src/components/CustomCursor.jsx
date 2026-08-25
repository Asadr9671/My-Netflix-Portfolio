import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const spotlightRef = useRef(null);

  useEffect(() => {
    // Check if pointer is fine (desktop/mouse)
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const spotlight = spotlightRef.current;
    if (!dot || !ring) return;

    let isVisible = false;

    // Center offsets
    const dotSize = 8;
    const ringSize = 40;

    // High performance GSAP quickTo setters
    const xToDot = gsap.quickTo(dot, "x", { duration: 0.05, ease: "power2.out" });
    const yToDot = gsap.quickTo(dot, "y", { duration: 0.05, ease: "power2.out" });
    const xToRing = gsap.quickTo(ring, "x", { duration: 0.18, ease: "power3.out" });
    const yToRing = gsap.quickTo(ring, "y", { duration: 0.18, ease: "power3.out" });

    // Initial positioning offscreen
    gsap.set([dot, ring], {
      x: -100,
      y: -100,
      opacity: 0,
      transformOrigin: "center center"
    });

    const showCursor = () => {
      if (!isVisible) {
        isVisible = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.25, ease: "power2.out" });
        if (spotlight) gsap.to(spotlight, { opacity: 1, duration: 0.4 });
      }
    };

    const hideCursor = () => {
      isVisible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.25, ease: "power2.out" });
      if (spotlight) gsap.to(spotlight, { opacity: 0, duration: 0.3 });
    };

    const handleMouseMove = (e) => {
      showCursor();

      const x = e.clientX;
      const y = e.clientY;

      xToDot(x - dotSize / 2);
      yToDot(y - dotSize / 2);
      xToRing(x - ringSize / 2);
      yToRing(y - ringSize / 2);

      if (spotlight) {
        spotlight.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
      }
    };

    // Interactive Hover expansion over links and buttons
    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, input, textarea, select, [role="button"], .cursor-pointer, [data-cursor-hover]');
      if (target) {
        gsap.to(ring, {
          scale: 1.5,
          borderColor: 'rgba(229, 9, 20, 0.9)',
          backgroundColor: 'rgba(229, 9, 20, 0.12)',
          duration: 0.2,
          ease: "power2.out"
        });
        gsap.to(dot, {
          scale: 0.6,
          duration: 0.2,
          ease: "power2.out"
        });
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target.closest('a, button, input, textarea, select, [role="button"], .cursor-pointer, [data-cursor-hover]');
      if (target) {
        gsap.to(ring, {
          scale: 1,
          borderColor: 'rgba(229, 9, 20, 0.6)',
          backgroundColor: 'transparent',
          duration: 0.25,
          ease: "power2.out"
        });
        gsap.to(dot, {
          scale: 1,
          duration: 0.25,
          ease: "power2.out"
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    window.addEventListener("mouseout", handleMouseOut, { passive: true });
    document.addEventListener("mouseleave", hideCursor);
    document.addEventListener("mouseenter", showCursor);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("mouseleave", hideCursor);
      document.removeEventListener("mouseenter", showCursor);
    };
  }, []);

  return (
    <div className="hidden md:block pointer-events-none">
      {/* Global Mouse Follower Spotlight Beam */}
      <div
        ref={spotlightRef}
        className="fixed top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none z-[9990] opacity-0 blur-[90px] transition-opacity duration-300 will-change-transform"
        style={{
          background: 'radial-gradient(circle, rgba(229,9,20,0.18) 0%, rgba(229,9,20,0.05) 45%, transparent 70%)'
        }}
      ></div>

      {/* Precision Inner Red Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none w-2 h-2 bg-red-600 rounded-full shadow-[0_0_12px_#E50914] will-change-transform"
      ></div>

      {/* Smooth Trailing Glow Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none w-10 h-10 border border-red-600/60 rounded-full flex items-center justify-center backdrop-blur-[0.5px] will-change-transform transition-[background-color,border-color] duration-150"
      ></div>
    </div>
  );
};

export default CustomCursor;