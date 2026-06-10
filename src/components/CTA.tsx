'use client'
import { useReveal } from '../hooks/useReveal'
import Icon from './Icon'

export default function CTA() {
  const ref = useReveal()
  return (
    <section id="contact" className="py-[80px] md:py-[120px] bg-white" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="reveal-left space-y-6">
            <span className="inline-flex items-center gap-2 bg-forest-pale text-forest text-label-md font-bold px-4 py-2 rounded-full">
              <Icon name="contact_support" className="text-sm" filled />
              Contact
            </span>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold text-primary">
              We're Here to Help — Contact Us Today
            </h2>
            <p className="text-secondary leading-relaxed">
              Call us or fill in the form and we'll get back to you promptly with a free, no-obligation quote.
            </p>
            <div className="space-y-4 pt-2">
              {[
                { href: 'tel:0400000000', icon: 'call', label: 'Phone', value: '0400 000 000' },
                { href: undefined, icon: 'location_on', label: 'Service Area', value: 'Rockhampton, QLD 4700' },
                { href: undefined, icon: 'schedule', label: 'Availability', value: 'Available 24/7' },
              ].map(({ href, icon, label, value }) => {
                const inner = (
                  <>
                    <div className="w-11 h-11 rounded-xl bg-forest-pale flex items-center justify-center group-hover:bg-forest transition-colors">
                      <Icon name={icon} className="text-forest group-hover:text-white transition-colors" filled />
                    </div>
                    <div>
                      <p className="text-xs text-secondary">{label}</p>
                      <p className="font-bold text-primary">{value}</p>
                    </div>
                  </>
                )
                return href ? (
                  <a key={label} href={href} className="flex items-center gap-3 group">{inner}</a>
                ) : (
                  <div key={label} className="flex items-center gap-3 group">{inner}</div>
                )
              })}
            </div>
          </div>

          <div className="reveal-right bg-sage-bg rounded-3xl p-8 border border-outline-variant/20 shadow-sm">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-primary mb-1.5">Name</label>
                  <input type="text" placeholder="Your name" className="w-full bg-white border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-primary mb-1.5">Phone</label>
                  <input type="tel" placeholder="Your phone" className="w-full bg-white border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-1.5">Email</label>
                <input type="email" placeholder="your@email.com" className="w-full bg-white border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-1.5">Address</label>
                <input type="text" placeholder="Property address" className="w-full bg-white border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-1.5">Message</label>
                <textarea rows={4} placeholder="Tell us about your pest problem..." className="w-full bg-white border border-outline-variant/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest transition-colors resize-none" />
              </div>
              <button type="submit" className="w-full bg-cta text-primary font-bold py-4 rounded-xl hover:bg-cta-hover transition-colors shadow-md flex items-center justify-center gap-2 active:scale-95">
                Submit Enquiry
                <Icon name="send" filled />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
