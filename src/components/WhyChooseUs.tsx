'use client'
import { useReveal } from '../hooks/useReveal'
import Icon from './Icon'

interface Reason {
  icon: string
  title: string
  description: string
}

const reasons: Reason[] = [
  {
    icon: 'location_on',
    title: 'Local Expertise',
    description: "Deep understanding of Central Queensland's unique termite pressures and local pest cycles.",
  },
  {
    icon: 'health_and_safety',
    title: 'Family Safety First',
    description: "We use low-toxicity, pet-safe treatments that target pests without compromising your family's health.",
  },
  {
    icon: 'verified_user',
    title: 'Guaranteed Results',
    description: "If the pests return within the warranty period, we'll come back and re-treat for free.",
  },
  {
    icon: 'description',
    title: 'Detailed Reporting',
    description: 'Every service comes with a comprehensive digital report including photos and recommendations.',
  },
]

export default function WhyChooseUs() {
  const ref = useReveal()
  return (
    <section id="why-us" className="py-[80px] md:py-[120px] bg-white" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 reveal-left">
            <span className="inline-flex items-center gap-2 bg-forest-pale text-forest text-label-md font-bold px-4 py-2 rounded-full mb-6">
              <Icon name="star" className="text-sm" filled />
              Our Difference
            </span>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold text-primary mb-6">
              Why Rockhampton Trusts Bonds
            </h2>
            <p className="text-secondary leading-relaxed">
              We combine decades of local experience with the latest in pest management technology
              to provide a service that is both effective and transparent.
            </p>
            <a
              href="#about"
              className="inline-flex items-center gap-2 mt-8 bg-cta text-primary font-bold px-6 py-3 rounded-xl hover:bg-cta-hover transition-colors shadow-md"
            >
              More About Us <Icon name="arrow_forward" />
            </a>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {reasons.map((r, i) => (
              <div
                key={r.title}
                className={`bg-sage-bg p-7 rounded-2xl border border-outline-variant/20 hover:shadow-md hover:-translate-y-1 transition-all duration-300 reveal delay-${(i + 1) * 100}`}
              >
                <div className="w-12 h-12 bg-forest rounded-xl flex items-center justify-center mb-5 shadow-md shadow-forest/20">
                  <Icon name={r.icon} className="text-white" filled />
                </div>
                <h4 className="font-black text-lg text-primary mb-2">{r.title}</h4>
                <p className="text-secondary text-sm leading-relaxed">{r.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
