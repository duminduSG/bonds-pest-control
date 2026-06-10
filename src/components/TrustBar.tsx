const items: string[] = [
  'Licensed & Insured',
  'Local Family Business',
  'Qualified Technicians',
  'Eco-Safe Treatments',
  'Termite Specialists',
  '20+ Years Experience',
  'Free Quotes',
  '24/7 Emergency',
]

export default function TrustBar() {
  const all = [...items, ...items]
  return (
    <div className="bg-primary py-4 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {all.map((item, i) => (
          <div key={i} className="flex items-center gap-3 px-8 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-cta" />
            <span className="text-white/90 font-semibold text-sm uppercase tracking-wider">{item}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
