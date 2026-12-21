import { asset } from '../lib/asset'

// Every fact here comes from the project's repository or Aarya's resume.
// `preview` = a coded interface preview (clearly labelled on the site) for projects whose code isn't public.

export type PreviewKind = 'aegis' | 'flint' | 'jarvis'

export interface Project {
  slug: string
  name: string
  client: string
  category: string
  year?: string
  headline: string
  summary: string
  problem: string
  built: string[]
  features: { title: string; body: string }[]
  stack: string[]
  accent: string
  cover?: string
  gallery: { src: string; caption: string }[]
  preview?: PreviewKind
  repo?: string
  note?: string
}

export const projects: Project[] = [
  {
    slug: 'ember-cafe',
    name: 'Ember Coffee House',
    client: 'Concept website for café owners',
    category: 'Restaurant & café website',
    headline: 'A café website that makes people want to walk in.',
    summary:
      'A scroll-driven, high-energy website for a specialty café: signature drinks in a 3D carousel, a matcha ritual that plays as you scroll, and table reservations built in.',
    problem:
      'Most café websites are a PDF menu and a phone number. They don’t capture the mood that makes people choose one café over the one next door — and they make booking a table harder than it should be.',
    built: [
      'Designed and built the full front end in React with Motion-powered scroll choreography.',
      'Built a small Express API that serves the menu and weekly events and accepts table reservations with validation.',
      'Kept a persistent “Reserve a table” prompt on screen so the next step is always one tap away.',
    ],
    features: [
      { title: '3D drink carousel', body: 'Signature drinks presented as a coverflow carousel with tasting notes and prices.' },
      { title: 'Scroll-to-whisk sequence', body: 'A ten-frame matcha ritual that animates as the visitor scrolls — the brand story, told visually.' },
      { title: 'Reservations', body: 'Name, date, time and party size, validated and stored by the API.' },
      { title: 'Menu & events API', body: 'Menu items and weekly events come from the backend, so they can change without a redesign.' },
    ],
    stack: ['React', 'Motion', 'Tailwind CSS', 'Express', 'Node.js'],
    accent: '#8FB35A',
    cover: asset('/work/cafe-hero.webp'),
    gallery: [
      { src: asset('/work/cafe-hero.webp'), caption: 'Hero with the 3D signature-menu carousel' },
      { src: asset('/work/cafe-menu.webp'), caption: 'Menu section with the community ticker' },
      { src: asset('/work/cafe-visit.webp'), caption: 'Visit section with address and hours' },
    ],
    repo: 'https://github.com/aaryathota/Website-for-cafe-owners',
  },
  {
    slug: 'flint-legal',
    name: 'Flint',
    client: 'Law Offices of Mary Kennedy · Illinois, USA',
    category: 'Internal business software',
    headline: 'Every client call, turned into a searchable record.',
    summary:
      'A full-stack internal tool, built with the TeamFlint team, that automatically converts a US law firm’s daily client calls into transcripts and stores them in a structured database.',
    problem:
      'A busy law practice takes client calls all day. Notes get lost, details are hard to find later, and re-listening to calls wastes billable time.',
    built: [
      'Owned end-to-end delivery across the stack: AWS backend infrastructure, API development, frontend UI design and database integration.',
      'Worked with a small team (TeamFlint) on a paid contract for a U.S.-based client.',
      'Delivered a production system that is now part of the firm’s daily internal workflow.',
    ],
    features: [
      { title: 'Automatic transcription', body: 'Daily client calls are converted to text without anyone typing notes.' },
      { title: 'Structured storage', body: 'Transcripts are stored in a database, organised and retrievable — not scattered across inboxes.' },
      { title: 'Internal web interface', body: 'A clean UI for the firm’s staff to browse and review their calls.' },
      { title: 'Cloud backend', body: 'AWS infrastructure and an API that keep the pipeline running every day.' },
    ],
    stack: ['AWS', 'REST API', 'Database', 'Frontend UI'],
    accent: '#C9A36B',
    preview: 'flint',
    gallery: [],
    note: 'The firm’s system is private and contains confidential client data, so the visuals here are an interface preview with placeholder data — not screenshots of the real system.',
  },
  {
    slug: 'ps-hov',
    name: 'P.Sonkar House of Ventures',
    client: 'Founder portfolio for Pratap Sonkar',
    category: 'Business & founder website',
    headline: 'A founder’s ventures, services and story in one place.',
    summary:
      'A multi-page website for the founder of P.Sonkar House of Ventures — with an admin panel so the founder can edit and publish every page himself.',
    problem:
      'A founder running several ventures needs one credible home online: who he is, what he runs, how people can work with him — and the ability to keep it current without calling a developer.',
    built: [
      'Designed and built a multi-page React site: Home, About, Ventures, Services and Contact.',
      'Built an admin panel where every field maps to the live website — choose a page, edit, publish.',
      'Connected Supabase for content and enquiries, plus email delivery and a pre-filled WhatsApp contact.',
    ],
    features: [
      { title: 'Self-serve admin panel', body: 'Page-by-page tabs to edit homepage copy and service cards, then publish to the live database.' },
      { title: 'Venture portfolio', body: 'Each venture presented as its own card with a short story.' },
      { title: 'Enquiry paths', body: 'Clear routes to invest, join the team or grow a business together.' },
      { title: 'Smooth motion', body: 'GSAP, Lenis smooth scrolling and Framer Motion for a premium feel.' },
    ],
    stack: ['React', 'Vite', 'React Router', 'Supabase', 'GSAP', 'Framer Motion', 'Lenis', 'EmailJS'],
    accent: '#3E63B8',
    cover: asset('/work/pshov-hero.webp'),
    gallery: [
      { src: asset('/work/pshov-hero.webp'), caption: 'Homepage hero' },
      { src: asset('/work/pshov-paths.webp'), caption: '“Three ways to be part of this” section' },
    ],
    repo: 'https://github.com/aaryathota/ps-hov_portfolio',
  },
  {
    slug: 'placement-portal',
    name: 'AI Placement Portal',
    client: 'Campus placement platform',
    category: 'Full-stack web application',
    headline: 'Hiring, from job post to offer, in one dashboard.',
    summary:
      'A placement management system with separate portals for students and recruiters, and an AI layer that reviews résumés and scores career readiness.',
    problem:
      'Campus placements run on spreadsheets, email chains and guesswork. Students can’t see where they stand; recruiters can’t manage applicants in one place.',
    built: [
      'Built separate student and recruiter portals with role-based access (JWT).',
      'Integrated a Groq-powered LLM for résumé analysis, readiness scoring, skill-gap detection and career advice.',
      'Used Supabase for the database, authentication and résumé file storage.',
    ],
    features: [
      { title: 'Student dashboard', body: 'Profile, résumé upload, job search with filters, and application tracking end-to-end.' },
      { title: 'Recruiter dashboard', body: 'Post jobs, see the application pipeline, and shortlist, reject or select candidates.' },
      { title: 'AI career report', body: 'Strengths, weaknesses, missing skills, readiness score and résumé score.' },
      { title: 'Secure by role', body: 'JWT authentication keeps student and recruiter areas separate.' },
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Groq'],
    accent: '#5B5BD6',
    cover: asset('/work/placement-recruiter.webp'),
    gallery: [
      { src: asset('/work/placement-recruiter.webp'), caption: 'Recruiter dashboard with application pipeline' },
      { src: asset('/work/placement-ai.webp'), caption: 'AI career report for a student' },
      { src: asset('/work/placement-student.webp'), caption: 'Student dashboard' },
      { src: asset('/work/placement-applicants.webp'), caption: 'Shortlist / select / reject applicants' },
    ],
    repo: 'https://github.com/aaryathota/PlacementPortal',
    note: 'Screenshots are of the real application running locally with sample demo data.',
  },
  {
    slug: 'aegis',
    name: 'AEGIS',
    client: 'Agentic AI for e-commerce support',
    category: 'AI automation',
    headline: 'Support tickets triaged by AI — with a human in control.',
    summary:
      'An agentic AI system that triages support tickets during e-commerce platform migrations, explains every decision, and asks a human before doing anything risky.',
    problem:
      'During a platform migration, support teams are buried in tickets that share hidden root causes. Sorting them by hand is slow; letting AI act blindly is risky.',
    built: [
      'Designed an OBSERVE → REASON → DECIDE → ACT agent loop.',
      'Used Groq + Llama 3.3 70B for fast root-cause analysis with confidence scores and full explanations.',
      'Built human-in-the-loop approvals: low-risk actions run automatically, high-risk ones wait for review — with a complete audit log.',
      'Built a glassmorphic React dashboard for live ticket monitoring and cross-merchant pattern detection.',
    ],
    features: [
      { title: 'Explainable decisions', body: 'Every action comes with a root cause, a confidence score and its reasoning.' },
      { title: 'Human approval queue', body: 'High-risk actions are held for a person to approve or reject.' },
      { title: 'Pattern detection', body: 'Spots the same problem across many merchants.' },
      { title: 'Audit log & thresholds', body: 'A full compliance trail, and a settings panel to tune what needs approval.' },
    ],
    stack: ['Python', 'Flask', 'React 18', 'TanStack Query', 'Tailwind CSS 4', 'Groq', 'Llama 3.3 70B'],
    accent: '#3FB8AF',
    preview: 'aegis',
    gallery: [],
    note: 'Visuals are an interface preview recreated from the project’s design, using placeholder data.',
  },
  {
    slug: 'jarvis',
    name: 'JARVIS',
    client: 'Personal AI voice assistant',
    category: 'AI & automation',
    headline: 'Speak a task. It gets done.',
    summary:
      'A voice-controlled AI assistant with 50+ features — email, calendar, YouTube and Instagram uploads, reminders, expenses — and memory of past conversations.',
    problem:
      'Everyday digital work is a hundred small tasks across a dozen apps. JARVIS explores how much of that can be handed to a voice command.',
    built: [
      'Built voice input, Groq-powered intent routing and persistent conversation memory.',
      'Integrated Gmail, Google Calendar, YouTube Data API, Instagram and Spotify for end-to-end automation.',
      'Added modes (Work, Study, Creative, Developer) that change tone and open the right tools.',
      'Built an autonomous agent module that breaks complex requests into multi-step plans.',
    ],
    features: [
      { title: 'Productivity', body: 'Tasks with priorities, calendar events, reminders, expense tracking and email monitoring.' },
      { title: 'Media automation', body: 'Find highlight moments, create Shorts and Reels, and upload — by voice.' },
      { title: 'Modes', body: 'Work, Study, Creative and Developer modes with their own tone and tools.' },
      { title: 'Dashboard', body: 'A command-deck web dashboard for the Shorts studio, alerts and system status.' },
    ],
    stack: ['Python', 'Groq', 'Llama 3.3 70B', 'SpeechRecognition', 'Flask', 'SQLite', 'MoviePy', 'Google APIs'],
    accent: '#38BDF8',
    preview: 'jarvis',
    gallery: [{ src: asset('/work/jarvis.webp'), caption: 'The JARVIS command-deck dashboard (assistant offline in this capture)' }],
    repo: 'https://github.com/aaryathota/JARVIS',
  },
]

export const moreProjects = [
  {
    name: 'FraudGuard',
    kind: 'Real-time fraud detection',
    body: 'Transaction risk scoring with an LLM backend, Hindi / Marathi / Tamil / Telugu support and 3D anomaly visualisation.',
    stack: ['React', 'Groq', 'Python'],
  },
  {
    name: 'FitForge',
    kind: 'Fitness & nutrition app',
    body: 'Track workouts and meals and get personalised advice, in a mobile-first single-page app.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/aaryathota/fitness-app',
  },
  {
    name: 'Expense Tracker',
    kind: 'Personal finance',
    body: 'Reads bank statements and turns them into clearer insights about where money goes.',
    stack: ['Python'],
    repo: 'https://github.com/aaryathota/expensetracker',
  },
  {
    name: 'Mood Playlists',
    kind: 'Spotify app',
    body: 'Suggests songs based on how you feel, using the Spotify API.',
    stack: ['Python', 'Spotify API'],
    repo: 'https://github.com/aaryathota/spotify',
  },
]
