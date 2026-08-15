import { ArrowDownRight } from 'lucide-react'

export function Navbar() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Ravi Hivre, home">RAVI<span>/</span>HIVRE</a>
      <a className="availability" href="#contact">Let&apos;s talk <ArrowDownRight size={14} /></a>
    </header>
  )
}
