import { useLayoutEffect, useRef } from 'react'
import { createHomeScrollAnimations } from '../animations/homeScroll'
import { Navbar } from '../components/Navbar/Navbar'
import { Hero } from '../components/Hero/Hero'
import { Projects } from '../components/Projects/Projects'
import { Skills } from '../components/Skills/Skills'
import { Contact } from '../components/Contact/Contact'

export function Home() {
  const main = useRef(null)
  useLayoutEffect(() => createHomeScrollAnimations(main.current), [])
  return <><Navbar /><main ref={main} className="portfolio-main"><Hero /><Projects /><Skills /><Contact /></main></>
}
