'use client'
import { useState, useEffect } from 'react'
import Icon from './Icon'

interface NavLink {
  label: string
  href: string
}

const navLinks: NavLink[] = [
  { label: 'Termites', href: '#termites' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [drawerOpen])

  return (
    <>
      <nav
        className={`w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-outline-variant/20'
            : 'bg-white/0'
        }`}
      >
        <div className="flex justify-between items-center h-20 px-5 md:px-10 max-w-[1280px] mx-auto">
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-forest flex items-center justify-center">
              <Icon name="pest_control" className="text-white text-base" filled />
            </div>
            <span className="font-black text-lg tracking-tight text-primary">
              Bonds<span className="text-forest"> T&amp;P</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-secondary hover:text-primary transition-colors font-medium text-sm"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="tel:0400000000"
              className="hidden lg:flex items-center gap-2 text-primary font-semibold text-sm hover:text-forest transition-colors"
            >
              <Icon name="call" className="text-forest text-base" filled />
              0400 000 000
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 bg-cta text-primary font-bold text-sm rounded-xl hover:bg-cta-hover transition-colors shadow-md active:scale-95"
            >
              Get Quote
            </a>
            <button
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl hover:bg-surface-container transition-colors"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[100] transition-all duration-300 ${
          drawerOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div
          className={`absolute inset-0 bg-primary/50 backdrop-blur-sm transition-opacity duration-300 ${
            drawerOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setDrawerOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-white flex flex-col shadow-2xl transition-transform duration-300 ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex justify-between items-center p-6 border-b border-outline-variant/20">
            <span className="font-black text-lg text-primary">Bonds T&amp;P</span>
            <button
              onClick={() => setDrawerOpen(false)}
              className="w-9 h-9 rounded-xl bg-surface-container-low flex items-center justify-center"
              aria-label="Close"
            >
              <Icon name="close" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto py-8 px-6">
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setDrawerOpen(false)}
                    className="block px-4 py-3 rounded-xl font-bold text-primary hover:bg-forest-pale hover:text-forest transition-colors text-lg"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="p-6 space-y-3 border-t border-outline-variant/20">
            <a
              href="#contact"
              className="block w-full bg-cta text-primary py-4 rounded-xl font-bold text-center shadow-lg active:scale-95 transition-transform hover:bg-cta-hover"
            >
              Get Free Quote
            </a>
            <a
              href="tel:0400000000"
              className="flex w-full items-center justify-center gap-2 bg-primary text-white py-4 rounded-xl font-bold active:scale-95 transition-transform"
            >
              <Icon name="call" filled />
              0400 000 000
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
