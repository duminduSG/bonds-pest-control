import Icon from './Icon'

const serviceLinks: string[] = ['Termite Inspections', 'Termite Barriers', 'General Pest Control', 'Pre-Purchase Inspections', 'Commercial Pest', 'Emergency Response']

interface PageLink { label: string; href: string }
const pageLinks: PageLink[] = [
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
  { label: 'Privacy Policy', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg bg-forest flex items-center justify-center">
                <Icon name="pest_control" className="text-white text-base" filled />
              </div>
              <span className="font-black text-lg">Bonds Termite &amp; Pest</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs mb-6">
              Effective, eco-friendly pest solutions that protect your family, home, and business
              from unwanted pests across Rockhampton and Central Queensland.
            </p>
            <div className="flex gap-3">
              {['share', 'alternate_email', 'language'].map((icon) => (
                <div key={icon} className="w-10 h-10 rounded-xl bg-white/5 hover:bg-forest transition-colors flex items-center justify-center cursor-pointer">
                  <Icon name={icon} className="text-white/70" />
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/50 mb-5">Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map((l) => (
                <li key={l}>
                  <a href="#services" className="text-white/70 hover:text-white transition-colors text-sm flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-forest-light" />{l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/50 mb-5">Pages</h4>
            <ul className="space-y-3">
              {pageLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-white/70 hover:text-white transition-colors text-sm">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/50 mb-5">Contact</h4>
            <div className="space-y-4">
              <a href="tel:0400000000" className="flex items-center gap-3 group">
                <Icon name="call" className="text-forest-light" filled />
                <span className="text-white/70 group-hover:text-white transition-colors text-sm">0400 000 000</span>
              </a>
              <div className="flex items-center gap-3">
                <Icon name="location_on" className="text-forest-light" filled />
                <span className="text-white/70 text-sm">Rockhampton, QLD 4700</span>
              </div>
              <div className="flex items-center gap-3">
                <Icon name="schedule" className="text-forest-light" filled />
                <span className="text-white/70 text-sm">Available 24/7</span>
              </div>
            </div>
            <a href="#contact" className="inline-flex items-center gap-2 mt-6 bg-brand-orange text-white font-bold px-5 py-3 rounded-xl hover:brightness-110 transition-all shadow-md active:scale-95 text-sm">
              Get Free Quote <Icon name="arrow_forward" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs text-center md:text-left">
            © 2024 Bonds Termite Management. All Rights Reserved. Licensed &amp; Insured.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-forest-light animate-pulse" />
            <span className="text-white/40 text-xs">Available 24/7 for emergencies</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
