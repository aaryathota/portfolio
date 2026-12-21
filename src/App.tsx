import { lazy, Suspense, useCallback, useState } from 'react'
import { BrowserRouter, HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Nav } from './components/Nav'
import { Footer } from './components/Footer'
import { WhatsAppFab } from './components/WhatsAppFab'
import { ForestBackdrop } from './components/ForestBackdrop'
import { SmoothScroll } from './components/SmoothScroll'
import { Preloader } from './components/Preloader'
import { ScrollProgress } from './components/ScrollProgress'
import Home from './pages/Home'
// Case studies load on demand so the home page ships less JavaScript.
const CaseStudy = lazy(() => import('./pages/CaseStudy'))

/** Coral curtain that sweeps up over the viewport on every route change (not on first load). */
function Curtain() {
  const { pathname } = useLocation()
  // Skip the very first render; show from the first navigation onward.
  const [initial] = useState(pathname)
  const [moved, setMoved] = useState(false)
  if (!moved && pathname !== initial) setMoved(true)
  if (!moved && pathname === initial) return null
  return (
    <motion.div
      key={pathname}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] bg-coral"
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      animate={{ clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)', 'inset(0% 0% 100% 0%)'] }}
      transition={{ duration: 0.95, times: [0, 0.42, 1], ease: [0.76, 0, 0.24, 1] }}
    />
  )
}

/** Page transition: old page fades out under the curtain, new page lifts in. */
function AnimatedRoutes({ ready }: { ready: boolean }) {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.main
        id="main"
        key={location.pathname}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 } }}
        exit={{ opacity: 0, y: -16, transition: { duration: 0.35, ease: [0.7, 0, 0.84, 0] } }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home ready={ready} />} />
          <Route path="/work/:slug" element={<Suspense fallback={<div className="min-h-screen" />}><CaseStudy /></Suspense>} />
          <Route path="*" element={<Home ready={ready} />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

// Preview builds hosted in a sandboxed frame use hash routing; production uses clean URLs.
const Router = import.meta.env.VITE_HASH_ROUTER === 'true' ? HashRouter : BrowserRouter

export default function App() {
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])
  return (
    <Router>
      <div className="grain">
        <ForestBackdrop />
        <a href="#main" className="sr-only z-[110] rounded-none bg-ivory px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Preloader onDone={done} />
        <SmoothScroll />
        <ScrollProgress />
        <Nav />
        <AnimatedRoutes ready={ready} />
        <Curtain />
        <Footer />
        <WhatsAppFab />
      </div>
    </Router>
  )
}
