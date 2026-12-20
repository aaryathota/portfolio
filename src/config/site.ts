// Single place to change contact details. Every CTA on the site reads from here.
export const site = {
  name: 'Aarya Thota',
  role: 'Freelance web developer',
  location: 'Breach Candy, Mumbai',
  email: 'aaryathota2@gmail.com',
  // Digits only, with country code — used to build wa.me links.
  whatsapp: '919820587087',
  phoneDisplay: '+91 98205 87087',
  instagram: 'https://www.instagram.com/tho_aarya_46/',
  instagramHandle: '@tho_aarya_46',
  github: 'https://github.com/aaryathota',
  // TODO: add your LinkedIn profile URL; the link is hidden while this is empty.
  linkedin: '',
  available: true,
  mockupTurnaround: '24–48 hours',
} as const

export const whatsappMessage =
  "Hi! I came across your portfolio and I'm interested in getting a website developed for my business. I'd love to discuss a free website mockup."

export const whatsappLink = (message: string = whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
