import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { contactInfo } from '../data/profile';

const Contact = () => {
  const ref = useRef(null);

  // React Form State tracking
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
    permission: false
  });

  const [sent, setSent] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Parallax translation for background text
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "12%"]);

  // Handle input changes dynamically
  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value
    }));
    setSent(false);
  };

  // Hand the message off to the visitor's email client via a mailto: link
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.permission) {
      alert("Please accept the contact permission checkbox so I can reply to you.");
      return;
    }

    const fullName = `${formData.firstName} ${formData.lastName}`.trim();
    const subject = `Portfolio enquiry from ${fullName}`;
    const body =
      `Name: ${fullName}\n` +
      `Email: ${formData.email}\n\n` +
      `${formData.message}\n`;

    window.location.href =
      `mailto:${contactInfo.email}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    setSent(true);
  };

  return (
    <section ref={ref} id="contact" className="bg-[#0b0b0b] w-full relative overflow-hidden flex items-center justify-center py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 border-t border-white/10 select-none">
      
      {/* Background Cinematic Red Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-red-600/10 rounded-full blur-[140px] pointer-events-none z-0"></div>

      {/* Background Parallax Netflix Watermark Text */}
      <motion.div 
        style={{ y }}
        className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center overflow-hidden pointer-events-none z-0 opacity-[0.04]"
      >
        <h1 
          className="text-[18vw] md:text-[14vw] leading-none font-black text-red-600 uppercase tracking-tighter select-none"
          style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
        >
          CONTACT
        </h1>
      </motion.div>

      {/* Form Card */}
      <div className="relative z-10 w-full max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="bg-[#141414]/95 backdrop-blur-2xl border border-white/15 w-full p-6 sm:p-8 md:p-10 text-white flex flex-col justify-between rounded-[2rem] md:rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.85)] relative overflow-hidden"
        >
          {/* Subtle internal top crimson highlight glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-90"></div>

          <div className="flex items-center justify-between mb-6 md:mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/10 border border-red-600/30 text-xs font-mono uppercase tracking-widest text-red-500">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping"></span>
              <span>EPISODE 04 // GET IN TOUCH</span>
            </div>
            <span className="text-xs font-mono text-white/40 tracking-wider hidden md:block">
              // LET'S BUILD SOMETHING CINEMATIC
            </span>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6 md:gap-8 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 w-full">
              
              {/* Left Column */}
              <div className="flex flex-col gap-5 md:gap-6">
                <div className="relative">
                  <input 
                    type="text" 
                    id="firstName" 
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First Name" 
                    required
                    className="w-full bg-transparent border-b border-white/20 pb-2 text-sm sm:text-base focus:outline-none focus:border-red-600 transition-colors placeholder-white/40 font-medium rounded-none text-white"
                  />
                </div>
                <div className="relative">
                  <input 
                    type="text" 
                    id="lastName" 
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last Name" 
                    required
                    className="w-full bg-transparent border-b border-white/20 pb-2 text-sm sm:text-base focus:outline-none focus:border-red-600 transition-colors placeholder-white/40 font-medium rounded-none text-white"
                  />
                </div>
                <div className="relative">
                  <input 
                    type="email" 
                    id="email" 
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email Address" 
                    required
                    className="w-full bg-transparent border-b border-white/20 pb-2 text-sm sm:text-base focus:outline-none focus:border-red-600 transition-colors placeholder-white/40 font-medium rounded-none text-white"
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="flex flex-col h-full">
                <div className="relative h-full flex flex-col">
                  <textarea 
                    id="message" 
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Type your message here..." 
                    required
                    className="w-full h-full min-h-[110px] md:min-h-[130px] bg-transparent border-b border-white/20 pb-2 text-sm sm:text-base focus:outline-none focus:border-red-600 transition-colors placeholder-white/40 font-medium resize-none rounded-none text-white"
                  ></textarea>
                </div>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-8 pt-4 border-t border-white/10">
              {/* Left text */}
              <div className="flex-1 flex items-start gap-3 text-xs sm:text-sm font-light text-white/70">
                <input 
                  type="checkbox" 
                  id="permission" 
                  checked={formData.permission}
                  onChange={handleChange}
                  className="mt-0.5 w-4 h-4 rounded-sm border-white/30 bg-transparent text-red-600 focus:ring-0 focus:ring-offset-0 cursor-pointer" 
                  style={{ accentColor: "#E50914" }}
                />
                <label htmlFor="permission" className="cursor-pointer leading-snug">
                  I give permission to contact me at this email address.
                </label>
              </div>

              {/* Right text & button */}
              <div className="flex-1 flex flex-col gap-4 text-xs text-white/50 font-light">
                <p className="leading-relaxed">
                  Prefer direct contact?{' '}
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="text-red-400 hover:text-red-300 underline decoration-red-600/40 underline-offset-2 transition-colors"
                  >
                    {contactInfo.email}
                  </a>
                  {' '}&bull;{' '}
                  <a
                    href={contactInfo.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-400 hover:text-red-300 underline decoration-red-600/40 underline-offset-2 transition-colors"
                  >
                    WhatsApp
                  </a>
                  {' '}&bull;{' '}
                  <a
                    href={contactInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-400 hover:text-red-300 underline decoration-red-600/40 underline-offset-2 transition-colors"
                  >
                    LinkedIn
                  </a>
                </p>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                  <p className="text-[11px] text-white/40 leading-tight">
                    {sent
                      ? "Email client opened — if not, reach me at the address above."
                      : "Open to full-time, graduate & freelance roles."}
                  </p>

                  <button
                    type="submit"
                    className="px-7 py-3 rounded-full bg-red-600 text-white font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2.5 hover:bg-red-700 transition-all duration-300 group whitespace-nowrap shadow-[0_0_20px_rgba(229,9,20,0.6)] hover:scale-105 active:scale-95"
                  >
                    Send Message
                    <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </form>

        </motion.div>
      </div>
    </section>
  );
};

export default Contact;