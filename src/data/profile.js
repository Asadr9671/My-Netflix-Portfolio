// ============================================================
//  CENTRAL PROFILE DATA — edit this one file to update the site
// ============================================================

export const profile = {
  firstName: 'Asad',
  lastName: 'Asghar',
  fullName: 'Asad Asghar',
  role: 'AI & Full-Stack Developer',
  tagline: 'Building intelligent, secure systems.',
  location: 'Faisalabad, Pakistan',

  university: 'FAST-NUCES',
  universityFull:
    'National University of Computer and Emerging Sciences (FAST-NUCES)',
  degree: 'BS Computer Science',
  gradYear: '2026',
  studyPeriod: 'Aug 2022 – Jun 2026',

  summary:
    'Final-year FAST-NUCES Computer Science student specializing in AI and Full-Stack Development. I build intelligent, secure systems with Python, C++, NLP and multimodal AI.',
};

// WhatsApp deep links need the number as digits only — no +, spaces or dashes.
const whatsappNumber = '923124817498';
const whatsappGreeting =
  'Hi Asad — I found your portfolio and wanted to get in touch.';

export const contactInfo = {
  email: 'asadr9671@gmail.com',
  phone: '+92-312-4817498',
  github: 'https://github.com/Asadr9671',
  linkedin: 'https://linkedin.com/in/asad-asghar-3390d',
  // Opens the WhatsApp app on mobile and WhatsApp Web on desktop, with the
  // greeting pre-typed so the visitor only has to hit send.
  whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappGreeting
  )}`,
  // Lives in /public. BASE_URL keeps this correct even if the site is
  // deployed under a subpath (e.g. GitHub Pages project sites).
  resume: `${import.meta.env.BASE_URL}Asad-Asghar-Resume.pdf`,
};

export const credentials = [
  {
    title: 'AI Internship Certificate',
    issuer: 'CodeAlpha',
    date: 'Nov 2025',
    url: 'https://www.linkedin.com/posts/asad-asghar-3390d_im-happy-to-share-that-ive-obtained-a-new-ugcPost-7389899945094434816-e-hr/',
  },
  {
    title: 'Letter of Recommendation',
    issuer: 'CodeAlpha',
    date: 'Nov 2025',
    url: 'https://www.linkedin.com/posts/asad-asghar-3390d_im-happy-to-share-that-ive-obtained-a-new-ugcPost-7389902471852150784-qckB/',
  },
];

export default profile;
