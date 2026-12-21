import { Hero } from '../components/sections/Hero'
import { Trust } from '../components/sections/Trust'
import { Work } from '../components/sections/Work'
import { WorkRing } from '../components/sections/WorkRing'
import { MidCta } from '../components/sections/MidCta'
import { Services } from '../components/sections/Services'
import { Process } from '../components/sections/Process'
import { WhyMe } from '../components/sections/WhyMe'
import { About } from '../components/sections/About'
import { Experience } from '../components/sections/Experience'
import { Tools } from '../components/sections/Tools'
import { Faq } from '../components/sections/Faq'
import { Contact } from '../components/sections/Contact'

export default function Home({ ready }: { ready: boolean }) {
  return (
    <>
      <Hero ready={ready} />
      <Trust />
      <WorkRing />
      <Work />
      <MidCta />
      <Services />
      <Process />
      <WhyMe />
      <About />
      <Experience />
      <Tools />
      <Faq />
      <Contact />
    </>
  )
}
