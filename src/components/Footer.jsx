import { profile, contactInfo } from '../data/profile';

const Footer = () => {
  const socials = [
    { label: 'GitHub', href: contactInfo.github, external: true },
    { label: 'LinkedIn', href: contactInfo.linkedin, external: true },
    { label: 'WhatsApp', href: contactInfo.whatsapp, external: true },
    { label: 'Email', href: `mailto:${contactInfo.email}` },
    { label: 'Resume', href: contactInfo.resume, download: 'Asad-Asghar-Resume.pdf' },
  ];

  return (
    <footer className="bg-[#050505] text-white py-8 md:py-10 px-5 sm:px-8 md:px-12 border-t border-white/10 select-none relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col space-y-6 md:space-y-8">

        {/* Top Section: Brand & Quick Links */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-white/10">
          <div className="space-y-1">
            <div className="text-xl sm:text-2xl font-black text-red-600 tracking-tighter flex items-center gap-1.5 drop-shadow-[0_2px_15px_rgba(220,38,38,0.9)]">
              ASAD<span className="w-1.5 h-1.5 rounded-full bg-white inline-block"></span>
            </div>
            <p className="text-[11px] sm:text-xs font-mono text-white/50 tracking-widest uppercase">
              // {profile.role} &bull; SEASON 2026
            </p>
          </div>

          {/* Quick Navigation Links */}
          <nav className="flex flex-wrap gap-4 sm:gap-6 md:gap-8 text-xs font-mono uppercase tracking-widest text-white/70">
            <a href="#home" className="hover:text-red-500 transition-colors">Home</a>
            <a href="#about" className="hover:text-red-500 transition-colors">About</a>
            <a href="#expertise" className="hover:text-red-500 transition-colors">Expertise</a>
            <a href="#skills" className="hover:text-red-500 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-red-500 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-red-500 transition-colors">Contact</a>
          </nav>
        </div>

        {/* Middle Section: Socials & External Profiles */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs font-mono text-white/60">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                download={s.download}
                target={s.external ? '_blank' : undefined}
                rel={s.external ? 'noopener noreferrer' : undefined}
                className="hover:text-red-500 transition-colors uppercase tracking-wider"
              >
                {s.label} //
              </a>
            ))}
          </div>

          <div className="text-white/40 tracking-widest uppercase text-[11px] sm:text-xs">
            LOCATION: {profile.location}
          </div>
        </div>

        {/* Bottom Copyright & Cinematic Tagline */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-4 border-t border-white/5 text-[10px] sm:text-[11px] font-mono text-white/40 uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} {profile.fullName}. All Rights Reserved.</p>
          <p className="text-red-500/80">STREAMING WORLDWIDE &bull; BUILT WITH REACT &amp; GSAP</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

