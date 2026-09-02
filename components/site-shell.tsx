'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ArrowRight, Menu, Phone, X } from 'lucide-react'

export const logo = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/solarLogo-removebg-preview-5lJ5b4nRb9GRBYSYt3yu1F24hgbtnR.png'
export const phone = 'tel:+917387761292'
export const whatsapp = 'https://wa.me/918308001998?text=Hello%20Green%20Tag%20Solar%20Energy%2C%20I%20would%20like%20to%20know%20more%20about%20solar%20solutions.'
export const email = 'mailto:greentagsolarenergy@gmail.com?subject=Solar%20enquiry%20for%20Green%20Tag%20Solar%20Energy'

const links = [
  ['Home', '/'], ['About', '/about'], ['Solutions', '/solutions'], ['Projects', '/projects'], ['Solar Guide', '/solar-guide'], ['FAQ', '/faq'], ['Contact', '/contact'], ['Blogs', '/blogs'],
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  useEffect(() => { setOpen(false); window.scrollTo({ top: 0, left: 0, behavior: 'auto' }) }, [pathname])
  return <header className="site-header"><div className="container nav-wrap"><Link href="/" className="brand" aria-label="Green Tag Solar Energy home"><img src={logo} alt="Green Tag Solar Energy" /></Link><nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Primary navigation">{links.map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined} className={pathname === href ? 'active' : undefined} onClick={() => setOpen(false)}>{label}</Link>)}<Link className="nav-cta" href="/contact" onClick={() => setOpen(false)}>Get a quote <ArrowRight size={16} /></Link></nav><button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X size={22} /> : <Menu size={22} />}</button></div></header>
}

export function SiteFooter() { return <footer className="footer"><div className="container footer-grid"><div><Link href="/"><img src={logo} alt="Green Tag Solar Energy" /></Link><p className="footer-tagline">Clean energy. Green future. Better tomorrow.</p></div><div><p className="footer-heading">Explore</p><div className="footer-links">{links.slice(1).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</div></div><div><p className="footer-heading">Talk to Green Tag</p><div className="footer-details"><a href={email}>greentagsolarenergy@gmail.com</a><a href={phone}>7387761292 / 8308001998</a><span>A/P-Bhalawani, Tal-Pandharpur,<br />Dist-Solapur, Maharashtra</span></div></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Green Tag Solar Energy</span><span>Solar EPC, installation & maintenance across Solapur.</span></div></footer> }

export function PageShell({ children, eyebrow, title, intro }: { children: React.ReactNode; eyebrow: string; title: React.ReactNode; intro?: string }) { return <><SiteHeader /><main><section className="page-hero"><div className="container"><p className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</p><h1>{title}</h1>{intro && <p className="page-intro">{intro}</p>}</div></section>{children}</main><SiteFooter /></> }

export function Callout() { return <section className="contact section"><div className="container contact-box"><div><p className="eyebrow">Let&apos;s make a brighter plan</p><h2>Ready to put your roof to work?</h2><p>Tell us about your property and we&apos;ll come back with a thoughtful next step.</p></div><div className="contact-actions"><Link href="/contact" className="button button-light">Request a proposal <ArrowRight size={17} /></Link><a href={phone} className="contact-link"><Phone size={17} /> Call 7387761292</a></div></div></section> }
