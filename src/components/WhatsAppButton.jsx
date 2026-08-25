import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { contactInfo } from '../data/profile';

// The disc is WhatsApp brand green (#25D366), deliberately kept off the site's
// crimson palette — a red WhatsApp button reads as a generic chat bubble and
// throws away the instant recognition that makes a floating button worth
// having. The hex is repeated in the class strings below because Tailwind
// can't read a JS constant; change all of them together.

const WhatsAppButton = () => {
  const discRef = useRef(null);
  const [labelOpen, setLabelOpen] = useState(false);
  const [pulsing, setPulsing] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const disc = discRef.current;
    if (!disc) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timers = [];

    // gsap.context() so the tween is killed on unmount, matching the pattern
    // the rest of the site uses.
    const ctx = gsap.context(() => {
      if (reduced) {
        // No entrance choreography, no auto-expand, no pulse — just be there.
        gsap.set(disc, { autoAlpha: 1, scale: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        disc,
        { autoAlpha: 0, scale: 0.4, y: 24 },
        { autoAlpha: 1, scale: 1, y: 0, duration: 0.7, delay: 0.6, ease: 'back.out(1.7)' }
      );

      // Introduce itself once — halo pulses, label slides open, then both
      // settle so the button stops competing with the rest of the page.
      timers.push(setTimeout(() => setPulsing(true), 1300));
      timers.push(setTimeout(() => setLabelOpen(true), 1900));
      timers.push(setTimeout(() => setLabelOpen(false), 5400));
      timers.push(setTimeout(() => setPulsing(false), 7200));
    });

    return () => {
      timers.forEach(clearTimeout);
      ctx.revert();
    };
  }, []);

  // The button is a shortcut *to* getting in touch, so it retires once the
  // contact form is on screen — which also keeps it clear of the Send button.
  // rootMargin rather than a threshold ratio: #contact is taller than the
  // viewport, so a ratio would be unreachable on short screens.
  useEffect(() => {
    const contact = document.getElementById('contact');
    if (!contact || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setAtContact(entry.isIntersecting),
      { threshold: 0, rootMargin: '0px 0px -30% 0px' }
    );
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    // Outer node owns the show/hide fade; the inner disc owns the GSAP
    // entrance. Keeping them on separate elements stops GSAP's inline opacity
    // from overwriting this transition.
    <div
      aria-hidden={atContact || undefined}
      className={`fixed bottom-6 right-6 z-[9990] transition-opacity duration-500 motion-reduce:transition-none md:bottom-8 md:right-8 ${
        atContact ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <a
        href={contactInfo.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        // Opens with "Chat on WhatsApp" so the accessible name contains the
        // visible label — voice control needs that to match (WCAG 2.5.3).
        aria-label="Chat on WhatsApp with Asad"
        tabIndex={atContact ? -1 : undefined}
        onMouseEnter={() => setLabelOpen(true)}
        onMouseLeave={() => setLabelOpen(false)}
        onFocus={() => setLabelOpen(true)}
        onBlur={() => setLabelOpen(false)}
        // A real outline, not a ring: box-shadow rings get stripped in
        // Windows high-contrast mode, outlines survive it.
        className="group flex items-center rounded-full focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        {/* Label pill — mono uppercase, borrowing the site's badge language */}
        <span
          className={`overflow-hidden whitespace-nowrap rounded-full bg-[#141414]/95 py-2.5 text-[11px] font-mono font-bold uppercase tracking-widest text-white shadow-[0_10px_30px_rgba(0,0,0,0.7)] backdrop-blur-xl transition-all duration-500 ease-out motion-reduce:transition-none ${
            labelOpen
              ? 'mr-3 max-w-[260px] border border-[#25D366]/40 px-4 opacity-100'
              : 'mr-0 max-w-0 border border-transparent px-0 opacity-0'
          }`}
        >
          Chat on WhatsApp
        </span>

        {/* Disc. Starts `invisible` so it never flashes un-animated on the
            first paint; GSAP's autoAlpha writes an inline visibility that
            overrides the class on both the animated and reduced-motion paths. */}
        <span
          ref={discRef}
          className="invisible relative flex h-14 w-14 items-center justify-center md:h-16 md:w-16"
        >
          {/* Expanding halo — plays on the intro beat, and again on hover */}
          <span
            className={`absolute inset-0 rounded-full bg-[#25D366] motion-reduce:hidden group-hover:animate-ping group-hover:opacity-30 ${
              pulsing ? 'animate-ping opacity-40' : 'opacity-0'
            }`}
          />

          <span className="relative flex h-full w-full items-center justify-center rounded-full bg-[#25D366] shadow-[0_10px_35px_rgba(37,211,102,0.45)] transition-transform duration-300 motion-reduce:transition-none group-hover:scale-110 group-active:scale-95">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-7 w-7 fill-white md:h-8 md:w-8"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </span>
        </span>
      </a>
    </div>
  );
};

export default WhatsAppButton;
