import Icon from './Icon'

export default function MobileBottomNav() {
  return (
    <nav className="fixed bottom-0 w-full z-50 md:hidden bg-white border-t border-outline-variant/30 shadow-lg">
      <div className="flex justify-around items-center h-16 px-2">
        <a href="tel:0400000000" className="flex flex-col items-center gap-1 text-secondary active:scale-90 transition-transform">
          <Icon name="call" className="text-xl" />
          <span className="text-[10px] font-semibold">Call</span>
        </a>
        <div className="flex flex-col items-center -mt-8">
          <a href="#contact" className="w-14 h-14 bg-cta text-primary rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-transform hover:bg-cta-hover">
            <Icon name="request_quote" />
          </a>
          <span className="text-[10px] font-bold text-primary mt-1">Quote</span>
        </div>
        <a href="#services" className="flex flex-col items-center gap-1 text-secondary active:scale-90 transition-transform">
          <Icon name="bug_report" className="text-xl" />
          <span className="text-[10px] font-semibold">Services</span>
        </a>
      </div>
    </nav>
  )
}
