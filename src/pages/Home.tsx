import { Hero } from '../components/sections/Hero'
import { Trust } from '../components/sections/Trust'
import { Career } from '../components/sections/Career'
import { Work } from '../components/sections/Work'
import { MidCta } from '../components/sections/MidCta'
import { Services } from '../components/sections/Services'
import { Process } from '../components/sections/Process'
import { WhyMe } from '../components/sections/WhyMe'
import { About } from '../components/sections/About'
import { Tools } from '../components/sections/Tools'
import { Faq } from '../components/sections/Faq'
import { Contact } from '../components/sections/Contact'
import type { Phase } from '../lib/ring'

// One constant element, so the intro finishing never re-renders the page below the hero.
const sections = (
  <>
    <Trust />
    <Career />
    <Work />
    <MidCta />
    <Services />
    <Process />
    <WhyMe />
    <About />
    <Tools />
    <Faq />
    <Contact />
  </>
)

export default function Home({ phase }: { phase: Phase }) {
  return (
    <>
      <Hero phase={phase} />
      {sections}
    </>
  )
}
