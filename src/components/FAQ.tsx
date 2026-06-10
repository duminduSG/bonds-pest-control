'use client'
import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import Icon from './Icon'

interface FAQItem {
  q: string
  a: string
}

const faqs: FAQItem[] = [
  { q: 'How much do your services cost?', a: 'Every property is different. We provide free, no-obligation quotes tailored to your specific situation after an initial consultation.' },
  { q: 'Do you offer warranties on termite barriers?', a: "All our termite management systems come with a comprehensive manufacturer's warranty and our own installation guarantee." },
  { q: 'How quickly can you respond?', a: 'For standard inspections we aim to book within 48 hours. Emergency callouts are available 24/7 — call us directly for urgent situations.' },
  { q: 'Are your treatments safe for pets and children?', a: 'Yes. We use low-toxicity, targeted products designed for modern residential use with clear safety instructions for every treatment.' },
  { q: 'How often should I have a termite inspection?', a: 'In Queensland, we recommend an inspection at least once every 12 months. Termites can cause significant structural damage in a very short period.' },
]

interface FAQRowProps {
  faq: FAQItem
  isOpen: boolean
  onToggle: () => void
}

function FAQRow({ faq, isOpen, onToggle }: FAQRowProps) {
  return (
    <div className="border-b border-outline-variant/30 last:border-0">
      <button
        className="w-full flex justify-between items-center py-5 text-left gap-4 group"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="font-bold text-primary group-hover:text-forest transition-colors">{faq.q}</span>
        <div className={`w-8 h-8 rounded-full border border-outline-variant/40 flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen ? 'bg-forest border-forest rotate-180' : ''}`}>
          <Icon name="expand_more" className={`text-base transition-colors ${isOpen ? 'text-white' : 'text-secondary'}`} />
        </div>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-48 pb-5' : 'max-h-0'}`}>
        <p className="text-secondary text-sm leading-relaxed">{faq.a}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null)
  const ref = useReveal()
  return (
    <section className="py-[80px] md:py-[120px] bg-sage-bg" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="reveal-left">
            <span className="inline-flex items-center gap-2 bg-forest-pale text-forest text-label-md font-bold px-4 py-2 rounded-full mb-6">
              <Icon name="help" className="text-sm" filled />
              FAQ
            </span>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold text-primary mb-6">
              Everything You Need to Know
            </h2>
            <p className="text-secondary leading-relaxed mb-8">
              Can't find your answer? Our team is available 24/7 to help.
            </p>
            <a href="tel:0400000000" className="inline-flex items-center gap-2 bg-cta text-primary font-bold px-6 py-3 rounded-xl hover:bg-cta-hover transition-colors shadow-md">
              <Icon name="call" filled />
              Call Us Now
            </a>
          </div>
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-outline-variant/20 reveal-right">
            {faqs.map((faq, i) => (
              <FAQRow
                key={faq.q}
                faq={faq}
                isOpen={openIdx === i}
                onToggle={() => setOpenIdx(openIdx === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
