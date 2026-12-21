import React, { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, User } from 'lucide-react'
import { client } from '../../sanityClient'

export default function Testimonials() {
  const [data, setData] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const sliderRef = useRef(null)

  useEffect(() => {
    client
      .fetch(
        `*[_type == "testimonials"][0]{
          heading,
          items[]{
            quote,
            name,
            role,
            "avatarUrl": avatar.asset->url
          }
        }`
      )
      .then((res) => setData(res))
      .catch((err) => console.error('Testimonials fetch error:', err))
  }, [])

  const items = data?.items || []

  const scrollToIndex = (index) => {
    const container = sliderRef.current
    if (!container || !items.length) return

    const safeIndex = (index + items.length) % items.length
    const cards = container.querySelectorAll('[data-testimonial-card]')
    const targetCard = cards[safeIndex]

    if (targetCard) {
      container.scrollTo({
        left: targetCard.offsetLeft - container.offsetLeft,
        behavior: 'smooth',
      })
      setActiveIndex(safeIndex)
    }
  }

  const handleScroll = () => {
    const container = sliderRef.current
    if (!container) return

    const cards = container.querySelectorAll('[data-testimonial-card]')
    if (!cards.length) return

    const scrollLeft = container.scrollLeft
    let closestIndex = 0
    let minDiff = Infinity

    cards.forEach((card, idx) => {
      const diff = Math.abs(card.offsetLeft - container.offsetLeft - scrollLeft)
      if (diff < minDiff) {
        minDiff = diff
        closestIndex = idx
      }
    })

    setActiveIndex(closestIndex)
  }

  if (!items.length) {
    return null
  }

  return (
    <section className="w-full py-12 sm:py-16 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header Row: Centered Heading + Right Arrows */}
        <div className="relative flex items-center justify-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight text-center">
            {data.heading || 'Parent Testimonials'}
          </h2>

          {/* Desktop Arrow Controls */}
          <div className="hidden sm:flex items-center gap-2 absolute right-0">
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              aria-label="Previous testimonial"
              className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:border-[#0B1F3A] text-[#0B1F3A] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              aria-label="Next testimonial"
              className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:border-[#0B1F3A] text-[#0B1F3A] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Cards Slider */}
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              data-testimonial-card
              className="w-[90%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 snap-start bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-7 flex flex-col justify-between min-h-[210px]"
            >
              {/* Quote */}
              <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-3.5 mt-8">
                {item.avatarUrl ? (
                  <img
                    src={item.avatarUrl}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover border border-slate-200 bg-slate-100 shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                    <User className="w-6 h-6 text-slate-400" />
                  </div>
                )}

                <div className="min-w-0">
                  <div className="text-sm sm:text-base font-extrabold text-[#0B1F3A] leading-snug truncate">
                    {item.name}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-500 leading-snug truncate">
                    {item.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-7">
          {items.map((_, index) => (
            <button
              key={`dot-${index}`}
              type="button"
              onClick={() => scrollToIndex(index)}
              aria-label={`Go to testimonial ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === index
                  ? 'w-7 bg-[#E8792A]'
                  : 'w-2.5 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}