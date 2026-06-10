'use client'
import { useReveal, useCountUp } from '../hooks/useReveal'

interface Stat {
  value: string
  label: string
}

const stats: Stat[] = [
  { value: '20+', label: 'Years of Experience' },
  { value: '500+', label: 'Satisfied Clients' },
  { value: '3k+', label: 'Properties Protected' },
  { value: '10k+', label: 'Inspections Conducted' },
]

interface StatItemProps {
  stat: Stat
  delay: number
}

function StatItem({ stat, delay }: StatItemProps) {
  const ref = useCountUp(stat.value)
  return (
    <div className={`text-center reveal delay-${delay}`}>
      <div ref={ref} className="text-5xl md:text-6xl font-black text-forest mb-2">
        {stat.value}
      </div>
      <div className="text-secondary text-sm md:text-base font-medium">{stat.label}</div>
    </div>
  )
}

export default function StatsCounter() {
  const sectionRef = useReveal()
  return (
    <section className="py-[80px] bg-sage-bg border-y border-forest/10" ref={sectionRef}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((s, i) => (
            <StatItem key={s.label} stat={s} delay={(i + 1) * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}
