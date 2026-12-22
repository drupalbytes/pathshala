import React, { useEffect, useRef, useState, useCallback } from 'react'
import { ChevronLeft, ChevronRight, Quote, User } from 'lucide-react'
import { client } from '../../sanityClient'

export default function Testimonials() {
  const [data, setData] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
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

  const scrollToIndex = useCallback(
    (index) => {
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
    },
    [items.length]
  )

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

  // Smooth auto-play (pauses on hover)
  useEffect(() => {
    if (isPaused || items.length <= 1) return

    const interval = setInterval(() => {
      scrollToIndex(activeIndex + 1)
    }, 4500)

    return () => clearInterval(interval)
  }, [activeIndex, isPaused, items.length, scrollToIndex])

  if (!items.length) {
    return null
  }

  return (
    <section
      className="w-full py-12 sm:py-16 bg-transparent"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header Row: Centered Heading + Right Arrows */}
        <div className="relative flex items-center justify-center mb-8 sm:mb-10">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight">
              {data.heading || 'Parent Testimonials'}
            </h2>
            <div className="mx-auto mt-2.5 h-1 w-14 rounded-full bg-[#E8792A]" />
          </div>

          {/* Desktop Arrow Controls */}
          <div className="hidden sm:flex items-center gap-2 absolute right-0">
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full bg-[#E8792A] hover:bg-[#d3671e] text-white flex items-center justify-center shadow-md shadow-orange-500/20 hover:shadow-lg transition-all duration-200 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full bg-[#E8792A] hover:bg-[#d3671e] text-white flex items-center justify-center shadow-md shadow-orange-500/20 hover:shadow-lg transition-all duration-200 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Cards Slider */}
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pt-2 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, index) => {
            const isActive = index === activeIndex

            return (
              <div
                key={`${item.name}-${index}`}
                data-testimonial-card
                className={`group relative w-[90%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 snap-start bg-white rounded-2xl border p-6 sm:p-7 flex flex-col justify-between min-h-[240px] transition-all duration-300 ease-out overflow-hidden hover:-translate-y-1.5 hover:shadow-xl ${
                  isActive
                    ? 'border-[#E8792A]/35 shadow-md shadow-orange-500/5'
                    : 'border-slate-100 shadow-sm hover:border-[#E8792A]/35'
                }`}
              >
                {/* Top Accent Bar (Reveals on Active / Hover) */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0B1F3A] via-[#E8792A] to-[#F59E0B] transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}
                />

                {/* Decorative Quote Icon */}
                <Quote
                  className="absolute top-5 right-5 w-8 h-8 text-orange-100 group-hover:text-orange-200 transition-colors duration-300 pointer-events-none"
                  fill="currentColor"
                />

                {/* Quote Text */}
                <p className="relative z-10 text-sm sm:text-[15px] text-slate-700 leading-relaxed pr-6">
                  &ldquo;{item.quote}&rdquo;
                </p>

                {/* Author Info */}
                <div className="relative z-10 flex items-center gap-3.5 mt-7 pt-4 border-t border-slate-100">
                  {item.avatarUrl ? (
                    <img
                      src={item.avatarUrl}
                      alt={item.name}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-orange-100 group-hover:ring-[#E8792A]/50 bg-slate-100 shrink-0 transition-all duration-300"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-orange-50 ring-2 ring-orange-100 flex items-center justify-center shrink-0">
                      <User className="w-6 h-6 text-[#E8792A]" />
                    </div>
                  )}

                  <div className="min-w-0">
                    <div className="text-sm sm:text-[15px] font-extrabold text-[#0B1F3A] leading-snug group-hover:text-[#E8792A] transition-colors duration-300">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-500 leading-snug mt-0.5">
                      {item.role}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-5">
          {items.map((_, index) => (
            <button
              key={`dot-${index}`}
              type="button"
              onClick={() => scrollToIndex(index)}
              aria-label={`Go to testimonial ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === index
                  ? 'w-8 bg-[#E8792A] shadow-sm shadow-orange-500/30'
                  : 'w-2.5 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}