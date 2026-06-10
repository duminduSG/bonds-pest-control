'use client'
import { useReveal } from '../hooks/useReveal'
import Icon from './Icon'

const features: string[] = [
  'Eco-Friendly Solutions',
  'Fast Response Times',
  'Affordable Pricing',
  'Long-Term Protection',
  'Flexible Scheduling',
  'Satisfaction Guarantee',
]

export default function About() {
  const ref = useReveal()
  return (
    <section id="about" className="py-[80px] md:py-[120px] bg-white" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="reveal-left relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] max-w-md mx-auto lg:mx-0">
              <img
                src="https://framerusercontent.com/images/0RQlpV7Muy2wp6848prXABnHk.jpg?width=816&height=900"
                alt="Bonds Pest Control team"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-forest/90 backdrop-blur-sm rounded-2xl p-5 text-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-forest-light/20 flex items-center justify-center">
                    <Icon name="eco" className="text-forest-light" filled />
                  </div>
                  <div>
                    <p className="font-bold">Eco-Certified</p>
                    <p className="text-white/70 text-sm">Safe for family &amp; pets</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden lg:flex absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl border border-outline-variant/20 p-5 items-center gap-3 animate-float">
              <div className="w-12 h-12 rounded-full bg-forest-pale flex items-center justify-center">
                <Icon name="verified_user" className="text-forest" filled />
              </div>
              <div>
                <p className="font-black text-2xl text-forest">99%</p>
                <p className="text-secondary text-xs">Satisfaction Rate</p>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="reveal-right order-1 lg:order-2 space-y-8">
            <div>
              <span className="inline-flex items-center gap-2 bg-forest-pale text-forest text-label-md font-bold px-4 py-2 rounded-full mb-5">
                <Icon name="info" className="text-sm" />
                About Us
              </span>
              <h2 className="text-display-lg-mobile md:text-headline-lg font-bold text-primary leading-tight">
                Say Goodbye to Pests for Good
              </h2>
            </div>
            <p className="text-body-lg text-secondary">
              We offer efficient, long-lasting pest control services that protect your home,
              business, and family. Bonds Termite &amp; Pest brings decades of Rockhampton
              expertise to every job.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map((f, i) => (
                <div key={f} className={`flex items-center gap-3 reveal delay-${(i % 4 + 1) * 100}`}>
                  <div className="w-6 h-6 rounded-full bg-forest-pale flex items-center justify-center shrink-0">
                    <Icon name="check" className="text-forest text-sm" />
                  </div>
                  <span className="text-on-surface font-medium text-sm">{f}</span>
                </div>
              ))}
            </div>
            <a
              href="#services"
              className="inline-flex items-center gap-2 bg-cta text-primary font-bold px-8 py-4 rounded-xl hover:bg-cta-hover transition-colors shadow-lg active:scale-95"
            >
              More About Us
              <Icon name="arrow_forward" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
