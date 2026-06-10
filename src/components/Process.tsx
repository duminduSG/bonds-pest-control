'use client'
import { useReveal } from '../hooks/useReveal'
import Icon from './Icon'

interface Step {
  num: string
  icon: string
  title: string
  desc: string
  color: string
}

const steps: Step[] = [
  { num: '01', icon: 'search', title: 'Thorough Inspection', desc: 'We use thermal imaging and moisture meters to detect hidden pest activity in your walls.', color: 'bg-forest' },
  { num: '02', icon: 'edit_note', title: 'Customised Strategy', desc: "Every home is different. We tailor a treatment plan specific to your property's architecture.", color: 'bg-forest-mid' },
  { num: '03', icon: 'construction', title: 'Precision Treatment', desc: 'Our licensed technicians apply targeted treatments using industry-leading equipment.', color: 'bg-forest' },
  { num: '04', icon: 'shield', title: 'Ongoing Monitoring', desc: 'Regular follow-ups and annual inspections to ensure your home stays pest-free forever.', color: 'bg-brand-orange' },
]

export default function Process() {
  const ref = useReveal()
  return (
    <section className="py-[80px] md:py-[120px] bg-sage-bg" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="text-center mb-14 reveal">
          <span className="inline-flex items-center gap-2 bg-forest-pale text-forest text-label-md font-bold px-4 py-2 rounded-full mb-5">
            <Icon name="timeline" className="text-sm" />
            How It Works
          </span>
          <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold text-primary">
            Our 4-Step Protection Process
          </h2>
        </div>

        {/* Desktop */}
        <div className="hidden md:grid grid-cols-4 gap-6 relative">
          <div className="absolute top-8 left-[12.5%] right-[12.5%] h-px bg-outline-variant/40 z-0" />
          {steps.map((step, i) => (
            <div key={step.num} className={`relative z-10 text-center reveal delay-${(i + 1) * 100}`}>
              <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                <Icon name={step.icon} className="text-white text-2xl" filled />
              </div>
              <span className="text-xs font-black text-secondary tracking-widest mb-2 block">{step.num}</span>
              <h3 className="font-black text-lg text-primary mb-3">{step.title}</h3>
              <p className="text-secondary text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Mobile */}
        <div className="md:hidden relative space-y-10 before:absolute before:left-7 before:top-0 before:bottom-0 before:w-px before:bg-forest/20">
          {steps.map((step, i) => (
            <div key={step.num} className={`relative pl-16 reveal delay-${(i + 1) * 100}`}>
              <div className={`absolute left-0 top-0 w-14 h-14 ${step.color} rounded-2xl flex items-center justify-center shadow-md z-10`}>
                <Icon name={step.icon} className="text-white" filled />
              </div>
              <span className="text-xs font-black text-secondary tracking-widest mb-1 block">{step.num}</span>
              <h4 className="font-black text-lg text-primary mb-2">{step.title}</h4>
              <p className="text-secondary text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
