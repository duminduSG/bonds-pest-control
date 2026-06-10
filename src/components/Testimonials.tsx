'use client'
import { useRef, useEffect, useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import Icon from './Icon'

interface Review {
  name: string
  role: string
  avatar: string
  quote: string
}

const reviews: Review[] = [
  { name: 'James Sutherland', role: 'Homeowner, Rockhampton', avatar: 'https://framerusercontent.com/images/HP1XXKwWN2nitphfWnGFz24noeU.jpg', quote: 'Bonds were fantastic. They arrived on time, were very thorough with the termite inspection, and explained everything clearly. Highly recommend for any Rockhampton homeowners.' },
  { name: 'Michelle Wright', role: 'Property Manager', avatar: 'https://framerusercontent.com/images/ON8G3f0ZIiriO3H9E3BM4VZI2U.jpg', quote: 'Professional service from start to finish. We had a major ant problem and they cleared it up in one visit. Use them every year now for our general spray.' },
  { name: 'Robert Davis', role: 'Restaurant Owner', avatar: 'https://framerusercontent.com/images/F2c5VyiVLJ6IXxGVVjTYg62AG4.jpg', quote: "Prompt, professional, and price was exactly as quoted. The report they provided after the termite inspection was the most detailed I've ever seen." },
  { name: 'Sarah Peterson', role: 'Homeowner, Yeppoon', avatar: 'https://framerusercontent.com/images/MNMqeNiG5PHu9zgAiPrXaWeM4f0.jpg', quote: "Eco-friendly service that always exceeds our expectations. Bonds are our go-to for all pest issues — highly recommended!" },
  { name: 'David Miller', role: 'SafeBuild Construction', avatar: 'https://framerusercontent.com/images/vgR7g2PCeJrtyb7DFxftsRHHBHc.jpg', quote: 'The termite barrier installation was seamless. Bonds explained everything clearly and was very fair on price. We refer them to all our clients.' },
]

function Stars() {
  return (
    <div className="flex text-yellow-400 gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
      ))}
    </div>
  )
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="shrink-0 w-80 md:w-96 bg-white rounded-2xl p-7 border border-outline-variant/20 shadow-sm flex flex-col gap-5 snap-start">
      <Stars />
      <p className="text-on-surface text-sm leading-relaxed italic flex-grow">&ldquo;{review.quote}&rdquo;</p>
      <div className="flex items-center gap-3 pt-2 border-t border-outline-variant/20">
        <img src={review.avatar} alt={review.name} className="w-11 h-11 rounded-full object-cover shrink-0 border-2 border-forest-pale" />
        <div>
          <p className="font-bold text-sm text-primary">{review.name}</p>
          <p className="text-secondary text-xs">{review.role}</p>
        </div>
      </div>
    </div>
  )
}

function CTACard() {
  return (
    <div className="shrink-0 w-80 md:w-96 bg-forest rounded-2xl p-8 flex flex-col justify-between snap-start">
      <div>
        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-6">
          <Icon name="call" className="text-white" filled />
        </div>
        <h3 className="text-2xl font-black text-white leading-tight mb-3">Call us and get the pest removed today</h3>
        <p className="text-white/70 text-sm">Fast response, honest pricing, guaranteed results.</p>
      </div>
      <a href="#contact" className="mt-8 inline-flex items-center justify-center gap-2 bg-white text-forest font-bold px-6 py-3 rounded-xl hover:bg-forest-pale transition-colors">
        Contact Us <Icon name="arrow_forward" />
      </a>
    </div>
  )
}

export default function Testimonials() {
  const ref = useReveal()
  const carouselRef = useRef<HTMLDivElement>(null)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const el = carouselRef.current
    if (!el) return
    let frame: number
    const scroll = () => {
      if (!isPaused) {
        if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
          el.scrollLeft = 0
        } else {
          el.scrollLeft += 0.6
        }
      }
      frame = requestAnimationFrame(scroll)
    }
    frame = requestAnimationFrame(scroll)
    return () => cancelAnimationFrame(frame)
  }, [isPaused])

  return (
    <section id="reviews" className="py-[80px] md:py-[120px] bg-white" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 reveal">
          <div>
            <span className="inline-flex items-center gap-2 bg-forest-pale text-forest text-label-md font-bold px-4 py-2 rounded-full mb-5">
              <Icon name="reviews" className="text-sm" filled />
              Testimonials
            </span>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold text-primary">Hear from Our Satisfied Clients</h2>
          </div>
          <div className="flex items-center gap-3 bg-sage-bg px-5 py-3 rounded-2xl border border-outline-variant/20">
            <span className="text-3xl font-black text-forest">4.9</span>
            <div>
              <Stars />
              <p className="text-xs text-secondary mt-1">200+ reviews</p>
            </div>
          </div>
        </div>
        <div
          ref={carouselRef}
          className="flex gap-5 overflow-x-auto hide-scrollbar snap-x pb-4 -mx-5 px-5"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <CTACard />
          {reviews.map((r) => <ReviewCard key={r.name} review={r} />)}
          {reviews.slice(0, 3).map((r) => <ReviewCard key={r.name + '-dup'} review={r} />)}
        </div>
      </div>
    </section>
  )
}
