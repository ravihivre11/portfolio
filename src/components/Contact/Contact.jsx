import { ArrowUpRight } from 'lucide-react'
import { SocialLinks } from '../SocialLinks/SocialLinks'
import { CrowdAnimation } from '../CrowdAnimation/CrowdAnimation'

export function Contact() {
  return <section className="panel contact" id="contact"><p className="section-index">04 — CONTACT</p><div className="contact-content"><p>Have an idea, a collaboration, or just want to say hello?</p><h2>Let&apos;s make<br />something <em>real.</em></h2><a className="email-link" href="mailto:ravihivre@gmail.com?subject=Hello%20Ravi">RAVIHIVRE@GMAIL.COM <ArrowUpRight size={18}/></a><SocialLinks /></div><CrowdAnimation /></section>
}
