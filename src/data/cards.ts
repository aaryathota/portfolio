import { asset } from '../lib/asset'

/* The cards in the loader and the hero arch.

   To swap an image: put a 640×400 .webp (or .jpg) in public/cards/ and change `image` below.
   To add or remove a card: add or remove a line. Phones show the first 7, larger screens show all.
   `image` left out = a plain title card, for work without a public screenshot. */

export interface ProjectCardData {
  /** Name printed on the card. */
  name: string
  /** What the picture shows; printed under the name. */
  detail: string
  image?: string
  /** Card colour, and its text colour. */
  ground: string
  ink: string
  /** Where the card goes: a case study or a section of the page. */
  to: string
  /** Coded mock-up rather than a real screenshot. Always labelled on the card. */
  preview?: boolean
}

export const MOBILE_CARDS = 7

const night = '#1c1738', cream = '#fff6e4'

export const cards: ProjectCardData[] = [
  { name: 'P.Sonkar', detail: 'founder website', ground: '#2f4fc4', ink: cream, image: asset('/cards/pshov-hero.webp'), to: '/work/ps-hov' },
  { name: 'JARVIS', detail: 'voice assistant', ground: '#0d2b3e', ink: '#a8ecff', image: asset('/cards/jarvis.webp'), to: '/work/jarvis' },
  { name: 'Ember', detail: 'café website concept', ground: '#c9432a', ink: cream, image: asset('/cards/cafe-hero.webp'), to: '/work/ember-cafe' },
  { name: 'Placement Portal', detail: 'hiring dashboard', ground: '#ffc83d', ink: night, image: asset('/cards/placement-recruiter.webp'), to: '/work/placement-portal' },
  { name: 'Flint', detail: 'law firm calls', ground: '#4a2338', ink: '#ffd9c2', image: asset('/cards/flint.webp'), to: '/work/flint-legal', preview: true },
  { name: 'FraudGuard', detail: 'real-time fraud detection', ground: '#ff7f5c', ink: night, to: '/#work' },
  { name: 'AEGIS', detail: 'AI support triage', ground: '#0f5a55', ink: '#d5fff1', image: asset('/cards/aegis.webp'), to: '/work/aegis', preview: true },
  // from here on: larger screens only
  { name: 'Ember', detail: 'the menu', ground: '#f3dcbb', ink: '#4a1d10', image: asset('/cards/cafe-menu.webp'), to: '/work/ember-cafe' },
  { name: 'Placement Portal', detail: 'AI career report', ground: '#6a55d9', ink: cream, image: asset('/cards/placement-ai.webp'), to: '/work/placement-portal' },
  { name: 'P.Sonkar', detail: 'three ways to join', ground: '#f6b8d0', ink: night, image: asset('/cards/pshov-paths.webp'), to: '/work/ps-hov' },
  { name: 'Ember', detail: 'plan a visit', ground: '#2c5a34', ink: '#eaf6c8', image: asset('/cards/cafe-visit.webp'), to: '/work/ember-cafe' },
  { name: 'Placement Portal', detail: 'student view', ground: '#bcd4ff', ink: night, image: asset('/cards/placement-student.webp'), to: '/work/placement-portal' },
]
