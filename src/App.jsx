import { useEffect, useLayoutEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { createSmoothScroll, scrollToTarget } from './animations/scroll'
import { ScrollTrigger } from './animations/gsap'
import { IntroPreloader } from './components/Preloader/IntroPreloader'
import { Home } from './pages/Home'
import { ProjectDetails } from './pages/ProjectDetails'

function RouteReset() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    window.history.scrollRestoration = 'manual'
    // This one-use value is set only by the project-page Back button.
    const targetId = sessionStorage.getItem('portfolio-return-target')
    if (!targetId) window.scrollTo(0, 0)

    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      if (targetId) {
        sessionStorage.removeItem('portfolio-return-target')
        scrollToTarget(`#${targetId}`)
      }
    })

    return () => cancelAnimationFrame(frame)
  }, [pathname])

  return null
}

function AnchorNavigation() {
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest('a[href^="#"]')
      if (!link || link.getAttribute('href') === '#') return
      const id = link.getAttribute('href')
      const target = document.querySelector(id)
      if (!target) return
      event.preventDefault()
      history.replaceState(null, '', id)
      scrollToTarget(target)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  return null
}

function PortfolioRoutes() {
  return <><RouteReset /><AnchorNavigation /><Routes><Route path="/" element={<Home />} /><Route path="/projects/:id" element={<ProjectDetails />} /></Routes></>
}

export default function App() {
  const [introComplete, setIntroComplete] = useState(false)

  useEffect(() => createSmoothScroll(), [])

  return (
    <BrowserRouter>
      {!introComplete && <IntroPreloader onComplete={() => setIntroComplete(true)} />}
      {introComplete && <PortfolioRoutes />}
    </BrowserRouter>
  )
}
