import Icon from './Icon'

interface TrustBadge {
  icon: string
  label: string
  sub: string
}

const trustBadges: TrustBadge[] = [
  { icon: 'workspace_premium', label: 'Experienced Professionals', sub: 'Certified experts delivering reliable results.' },
  { icon: 'schedule', label: '24/7 Availability', sub: 'Always ready for emergency pest control.' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pb-20 md:pb-28 hero-mesh overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-forest/5 rounded-full blur-3xl translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-3xl -translate-x-1/2" />
      </div>

      <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Text */}
        <div className="space-y-8 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <div className="inline-flex items-center gap-2 bg-forest-pale border border-forest/20 rounded-full px-4 py-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((i) => (
                <span
                  key={i}
                  className="material-symbols-outlined text-yellow-400 text-sm"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
              ))}
            </div>
            <span className="text-forest font-bold text-sm">500+ ratings</span>
          </div>

          <h1 className="text-display-lg-mobile md:text-display-lg font-black text-primary leading-[1.1] tracking-tight">
            Reliable Pest Control for a{' '}
            <span className="text-forest">Safer Tomorrow</span>
          </h1>

          <p className="text-body-lg text-secondary max-w-lg leading-relaxed">
            Available 24/7, dedicated to providing effective, eco-friendly pest solutions that
            protect your family, home, and business across Rockhampton.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="px-8 py-4 bg-cta text-primary font-bold rounded-xl hover:bg-cta-hover transition-all shadow-lg flex items-center justify-center gap-2 active:scale-95 text-base"
            >
              Book Now
              <Icon name="arrow_forward" />
            </a>
            <a
              href="tel:0400000000"
              className="px-8 py-4 border-2 border-primary/20 text-primary font-bold rounded-xl hover:border-primary hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2 active:scale-95 text-base"
            >
              <Icon name="call" filled />
              0400 000 000
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            {trustBadges.map((b) => (
              <div key={b.label} className="flex items-start gap-3 bg-white rounded-2xl p-4 shadow-sm border border-outline-variant/20 flex-1">
                <div className="w-10 h-10 rounded-xl bg-forest-pale flex items-center justify-center shrink-0">
                  <Icon name={b.icon} className="text-forest" filled />
                </div>
                <div>
                  <p className="font-bold text-sm text-primary">{b.label}</p>
                  <p className="text-xs text-secondary mt-0.5">{b.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop image */}
        <div className="relative animate-fade-up hidden lg:block" style={{ animationDelay: '0.25s' }}>
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[5/6]">
            <img
              src="https://framerusercontent.com/images/ZNEWEpmPO6CaDuISFxVP9241reM.jpg?width=1310&height=1310"
              alt="Professional pest control technician"
              className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/40 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="font-black text-xl">Bonds Termite &amp; Pest</p>
              <p className="text-white/80 text-sm">Rockhampton's Trusted Experts</p>
            </div>
          </div>
          <div className="absolute -top-5 -left-8 bg-white rounded-2xl shadow-xl border border-outline-variant/20 p-4 flex items-center gap-3 animate-float">
            <div className="w-12 h-12 rounded-full bg-forest flex items-center justify-center">
              <Icon name="verified_user" className="text-white" filled />
            </div>
            <div>
              <p className="font-black text-primary">Fully Licensed</p>
              <p className="text-xs text-secondary">QBCC Certified</p>
            </div>
          </div>
          <div className="absolute -bottom-5 -right-6 bg-forest rounded-2xl shadow-xl p-4 flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-forest-light animate-pulse" />
            <div>
              <p className="font-bold text-white text-sm">Available 24/7</p>
              <p className="text-white/70 text-xs">Emergency callouts</p>
            </div>
          </div>
        </div>

        {/* Mobile image */}
        <div className="lg:hidden animate-fade-up" style={{ animationDelay: '0.3s' }}>
          <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/5]">
            <img
              src="https://framerusercontent.com/images/ZNEWEpmPO6CaDuISFxVP9241reM.jpg?width=1310&height=1310"
              alt="Professional pest control technician"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/50 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 bg-white/10 backdrop-blur-md rounded-xl p-4 flex items-center gap-3 border border-white/20">
              <Icon name="verified_user" className="text-forest-light" filled />
              <div className="text-white">
                <p className="font-bold text-sm">Licensed &amp; Insured</p>
                <p className="text-white/70 text-xs">QBCC #1234567</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
