'use client'
import { useReveal } from '../hooks/useReveal'
import Icon from './Icon'

export default function FooterCTA() {
  const ref = useReveal()
  return (
    <section className="py-[80px] md:py-[100px] bg-sage-bg" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="bg-primary rounded-[2rem] overflow-hidden relative">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl -mr-20 -mt-20" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-forest-light/5 rounded-full blur-3xl -ml-20 -mb-20" />
          </div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 p-10 md:p-16">
            <div className="text-center lg:text-left reveal-left">
              <h2 className="text-2xl md:text-4xl font-black text-white leading-tight">
                Let us solve your pest<br className="hidden md:block" /> control problems
              </h2>
              <p className="text-white/60 mt-4 max-w-md">
                Don't leave your biggest asset to chance. Get a professional assessment today.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 reveal-right">
              <a href="#contact" className="px-8 py-4 bg-brand-orange text-white font-bold rounded-xl hover:brightness-110 shadow-lg transition-all active:scale-95 flex items-center gap-2 justify-center">
                Contact Us <Icon name="arrow_forward" />
              </a>
              <a href="tel:0400000000" className="px-8 py-4 border-2 border-white/20 text-white font-bold rounded-xl hover:bg-white/10 transition-all active:scale-95 flex items-center gap-2 justify-center">
                <Icon name="call" filled />
                0400 000 000
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
