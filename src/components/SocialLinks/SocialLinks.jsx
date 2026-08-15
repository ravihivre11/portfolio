import { ArrowUpRight } from 'lucide-react'

const links = [
  { name: 'GitHub', href: 'https://github.com/ravihivre11' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ravihivre11' },
  { name: 'Instagram', href: 'https://www.instagram.com/ravih.11' },
]

export function SocialLinks() {
  return <div className="social-links">
    {links.map(({ name, href }) => <a href={href} target="_blank" rel="noreferrer" key={name}>{name} <ArrowUpRight size={14} /></a>)}
  </div>
}
