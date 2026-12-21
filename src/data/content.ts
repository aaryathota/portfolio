import {
  Store, MousePointerClick, ShoppingBag, Boxes, LayoutDashboard, Sparkles, Gauge,
  type LucideIcon,
} from 'lucide-react'

export interface Service {
  icon: LucideIcon
  title: string
  what: string
  problem: string
  gain: string
}

export const services: Service[] = [
  {
    icon: Store,
    title: 'Business websites',
    what: 'A custom website that explains what you do, shows your work and makes it easy to contact you.',
    problem: 'People search for you, land on an outdated page (or nothing at all), and call your competitor instead.',
    gain: 'You look as good online as you are in person — and enquiries come to you.',
  },
  {
    icon: MousePointerClick,
    title: 'Landing pages',
    what: 'One focused page for one offer, campaign or launch, built to get a single action.',
    problem: 'Ads and Instagram posts send people to a homepage where they get lost.',
    gain: 'More of the traffic you already pay for turns into calls, bookings or sign-ups.',
  },
  {
    icon: ShoppingBag,
    title: 'E-commerce',
    what: 'An online store with product pages, cart and checkout that feel at home on a phone.',
    problem: 'Selling only through DMs and marketplaces means manual work and someone else’s rules.',
    gain: 'Customers can browse and buy at 2 a.m. without messaging you first.',
  },
  {
    icon: Boxes,
    title: 'Custom web applications',
    what: 'Software built around how your business actually works — portals, booking systems, internal tools.',
    problem: 'Off-the-shelf tools almost fit, so your team fills the gaps with spreadsheets and copy-paste.',
    gain: 'The process runs the way you want, and your team gets hours back each week.',
  },
  {
    icon: LayoutDashboard,
    title: 'Dashboards & admin panels',
    what: 'A clear view of your orders, leads or operations, and a panel to update your site yourself.',
    problem: 'Important numbers live in five places, and every website edit needs a developer.',
    gain: 'You see what’s happening at a glance — and change your own content in minutes.',
  },
  {
    icon: Sparkles,
    title: 'AI integrations & automation',
    what: 'AI that reads, sorts, drafts and summarises — connected to the tools you already use.',
    problem: 'Repetitive work like replying, triaging, data entry and note-taking eats your day.',
    gain: 'The routine runs itself, with a human approving anything that matters.',
  },
  {
    icon: Gauge,
    title: 'Redesigns & performance',
    what: 'A modern rebuild of an existing site: faster, mobile-first and easier to use.',
    problem: 'A slow, dated site quietly costs you trust — most visitors leave before it loads.',
    gain: 'A site that loads quickly, works on every phone and reflects the business you are today.',
  },
]

export const steps = [
  { step: '01', title: 'Message me on WhatsApp', body: 'Tell me about your business and what you need. A few lines is enough.' },
  { step: '02', title: 'Get your free mockup', body: 'Within 24–48 hours I send a design of your homepage. No cost, no obligation.' },
  { step: '03', title: 'Build', body: 'If you like it, I build the full site — with regular previews so there are no surprises.' },
  { step: '04', title: 'Launch & support', body: 'I set up hosting and your domain, launch, and stay available for changes.' },
]

export const reasons = [
  { title: 'Built for you, not from a template', body: 'Every site is designed around your business, your customers and your goal.' },
  { title: 'Mobile-first', body: 'Most of your customers will see your site on a phone, so that’s where design starts.' },
  { title: 'Design to deployment, one person', body: 'Design, front end, back end, database and hosting — you deal with one person who owns all of it.' },
  { title: 'I start with the business goal', body: 'From working in Deloitte’s SAP practice I learned to turn business requirements into clear technical plans.' },
  { title: 'Fast and responsive', body: 'Optimised images, lean code and smooth animation that doesn’t slow your site down.' },
  { title: 'Clear communication', body: 'Plain language, regular updates on WhatsApp, and no jargon.' },
]

export const faqs = [
  { q: 'What exactly is the free mockup?', a: 'A design of your homepage, made for your business, delivered within 24–48 hours. You can see what your site could look like before deciding anything. There’s no cost and no obligation.' },
  { q: 'How much does a website cost?', a: 'It depends on what you need: a one-page site and a booking system are very different projects. Start with the free mockup and I’ll give you a clear quote for your exact scope.' },
  { q: 'How long does it take to build?', a: 'It depends on the size of the project. Once we agree on the scope I’ll give you a timeline, with previews along the way.' },
  { q: 'Will I be able to update the website myself?', a: 'Yes, if you want to. I can build an admin panel where you edit text, images and services and publish them yourself, like I did for P.Sonkar House of Ventures.' },
  { q: 'Do you handle hosting and the domain?', a: 'Yes. I can set up hosting, connect your domain and get everything live. The domain and hosting are registered in your name, so you own them.' },
  { q: 'Do you only work with businesses in Mumbai?', a: 'I’m based in Breach Candy, Mumbai, and happy to meet local clients, but I also work remotely. I’ve delivered work for a client in the United States.' },
]

export const trust = [
  'Deloitte India · SAP Deployment Cell',
  'Contract developer · U.S. law firm',
  'Full-Stack Intern · Runtime Solutions',
  'Founder website · P.Sonkar House of Ventures',
  'UI/UX design · Impactshaala',
  'B.Tech Information Technology · KJ Somaiya',
]

export const toolGroups = [
  { label: 'Websites & interfaces', items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Motion', 'GSAP'] },
  { label: 'Backends & data', items: ['Node.js', 'Express', 'Flask', 'PostgreSQL', 'Supabase', 'REST APIs', 'JWT Auth'] },
  { label: 'AI & automation', items: ['Groq', 'Llama 3.3', 'Claude API', 'LangChain', 'LangFuse', 'RAG'] },
  { label: 'Cloud & delivery', items: ['AWS', 'Git & GitHub', 'Linux', 'Vercel-ready builds'] },
]
