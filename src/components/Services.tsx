'use client'
import { useReveal } from '../hooks/useReveal'
import Icon from './Icon'

interface Badge {
  text: string
  bg: string
  text_color: string
}

interface Service {
  title: string
  description: string
  image?: string
  badge?: Badge
  link: string
}

const services: Service[] = [
  {
    title: 'Termite Inspections',
    description: 'Comprehensive visual and thermal assessments to detect activity before major damage occurs.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZJxpMVSkeon21uuKiVtIhci5L-Dkb9e4LtZLd-zL3VuCGTKoN0BW59G9z6YwC5CcFtOqN2TVVE0txNCZAuIO77MfLwZFOUx4jwTQjv-bE12CfxJGNHlraWMOOfk57bM5CcwPB5dWF15m6q4E8Zd09qM-lC24xZ3gkNKaFM-IXnB3jxJIxXR2tnWzHxX5e7hVa4AY-C6ZkTIX24sfMLKVI0uFz9eS6JEp-NVFTxo7iXit9yVxvzxFRsQsLDFe6vhzrwIZCpolujCf0',
    badge: { text: 'Most Popular', bg: 'bg-forest', text_color: 'text-white' },
    link: 'Find Out More',
  },
  {
    title: 'Termite Barriers',
    description: "Leading chemical and physical barriers tailored to your property and Rockhampton's harsh conditions.",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6j-pisHINwd9tgRKFFjGgQc3Vl-YxY_Vezd-OB6z6QpfCjsRNHr4xPIdGuhQGWWL3-sJEc_V9WQhdXtv3UO-cvnaWe-dkKvnWUvSwGAc2izJwg2wT-8bpGpm8avg6_r4y4oeNZ1yFo-P1cEIpehwqABS55wvNhDmvFOQolr60xj7RAH-ndTPeGXr0hnVormHcKuFUAOseddpmQcR_1FUgMkP9UhBGo0suLbFPOpd9MUVULtwWYH9Swkjf8S8oksHI1bDm6ETMe-ze',
    link: 'Find Out More',
  },
  {
    title: 'General Pest Control',
    description: 'Safe elimination of cockroaches, ants, spiders, and silverfish using eco-friendly low-toxicity methods.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCM_I2K1p6CMCzsql3AeYI0y9P3NtJPVJp5bMUt_7tF3sMXXy6ugEzfTJRRJxf6Wt5L3QA_5zxuCH1kYiT4A_cadfbf5p0nj85Hvslbmw07YewH1Kzb3E0jkcJC9rMAkonCGB8nAF3vvtx0ZSaU58WFZW62siahuM91-_2N5jhm4ieRa2oO3VmY79Zx_urR37aWDd_UgSQ4iA46MGYEJ_fSK0Va-DPRJinKJIsmUSefMUjp2zIfE57Vsnd8YAlHb5txGGxmMyHj6hBb',
    badge: { text: 'Eco-Safe', bg: 'bg-forest-pale', text_color: 'text-forest' },
    link: 'Find Out More',
  },
  {
    title: 'Pre-Purchase Inspections',
    description: 'Critical detailed reporting before you buy, ensuring your investment is structurally sound.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoCXp3lqPEZPz9tzd1iZcQs7Ip2wbYGnaMAp_xIzGmngnmVWRaQe8PuGbjdPBHscldnB66QSeWJ-ev8NHnYoYUgxRTzmN_eL5qVvPo4Prv0mo4ObBheE3PtSZUUNfxymLvSTF7sBLQow6TcXWCMgm8sCAECkaqBo8ntQyC7M5YY4xQZJeIBgenVcufakZ-LiCvDFLS3Dd3yaRUNE2MPVVikpSfplttQc6oVl5Cf48wZKPdUi5KyQt622hOcLszZzZj0Gfkq5XqrrA',
    link: 'Book Inspection',
  },
  {
    title: 'Commercial Pest Control',
    description: 'Maintenance programs for hospitality, industrial, and retail spaces across Central Queensland.',
    link: 'Corporate Enquiries',
  },
  {
    title: 'Emergency Response',
    description: 'Fast response for urgent infestations. We arrive promptly so you can get back to normal life.',
    badge: { text: '24/7', bg: 'bg-brand-orange', text_color: 'text-white' },
    link: 'Get Emergency Help',
  },
]

interface ServiceCardProps {
  service: Service
  delay: number
}

function ServiceCard({ service, delay }: ServiceCardProps) {
  return (
    <div className={`group bg-white rounded-2xl overflow-hidden border border-outline-variant/20 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 flex flex-col reveal delay-${delay}`}>
      {service.image && (
        <div className="relative h-52 overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
          {service.badge && (
            <span className={`absolute top-4 left-4 text-xs font-bold px-3 py-1.5 rounded-full ${service.badge.bg} ${service.badge.text_color}`}>
              {service.badge.text}
            </span>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      )}
      <div className="p-7 flex flex-col flex-grow">
        <h3 className="font-black text-xl text-primary mb-3">{service.title}</h3>
        <p className="text-secondary text-sm leading-relaxed flex-grow mb-5">{service.description}</p>
        <a href="#contact" className="inline-flex items-center gap-2 text-forest font-bold text-sm hover:gap-3 transition-all">
          {service.link}
          <Icon name="arrow_forward" className="text-base" />
        </a>
      </div>
    </div>
  )
}

export default function Services() {
  const ref = useReveal()
  return (
    <section id="services" className="py-[80px] md:py-[120px] bg-sage-bg" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 reveal">
          <div>
            <span className="inline-flex items-center gap-2 bg-forest-pale text-forest text-label-md font-bold px-4 py-2 rounded-full mb-5">
              <Icon name="bug_report" className="text-sm" />
              Solutions
            </span>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold text-primary max-w-lg">
              Tailored Pest Control Solutions for Every Need
            </h2>
          </div>
          <a href="#contact" className="shrink-0 inline-flex items-center gap-2 text-forest font-bold hover:gap-3 transition-all">
            All services <Icon name="arrow_forward" />
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} delay={Math.min((i % 3 + 1) * 100, 300)} />
          ))}
        </div>
      </div>
    </section>
  )
}
