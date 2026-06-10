'use client'
import { useReveal, useCountUp } from '../hooks/useReveal'

interface BigStatProps {
  value: string
  label: string
}

function BigStat({ value, label }: BigStatProps) {
  const ref = useCountUp(value, 2000)
  return (
    <div className="text-center">
      <div ref={ref} className="text-5xl md:text-7xl font-black text-white mb-3">{value}</div>
      <p className="text-white/70 font-medium">{label}</p>
    </div>
  )
}

export default function ImpactBanner() {
  const ref = useReveal()
  return (
    <section className="bg-forest py-[80px] md:py-[100px] relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-forest-light/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>
      <div className="max-w-[1280px] mx-auto px-5 md:px-6 relative z-10">
        <div className="reveal mb-14 text-center">
          <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold text-white">
            Pests Eliminated, Experience, and Happy Customers
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto">
            At Bonds, we offer customised pest control solutions that guarantee long-lasting results.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 reveal delay-200">
          <BigStat value="99%" label="Customer Satisfaction Rate" />
          <BigStat value="10k+" label="Treatments Delivered" />
          <BigStat value="20+" label="Years Local Experience" />
          <BigStat value="500+" label="Five-Star Reviews" />
        </div>
      </div>
    </section>
  )
}
