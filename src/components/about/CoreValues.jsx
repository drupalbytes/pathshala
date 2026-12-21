import React from 'react'
import { ShieldCheck, Search, Heart, Sparkles } from 'lucide-react'

const iconMap = {
  shieldCheck: ShieldCheck,
  search: Search,
  heart: Heart,
  sparkles: Sparkles,
}

const cardBgMap = {
  navy: 'bg-[#0B1F3A]',
  orange: 'bg-[#E8792A]',
  crimson: 'bg-[#E1063C]',
  green: 'bg-[#047857]',
}

export default function CoreValues({ heading, items = [] }) {
  if (!items.length) return null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 sm:mt-16 pb-14 sm:pb-20">
      <h2 className="text-center text-xl sm:text-2xl font-extrabold text-[#0B1F3A] tracking-tight uppercase mb-8">
        {heading}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {items.map((item, index) => {
          const IconComponent = iconMap[item.icon] || ShieldCheck
          const bgClass = cardBgMap[item.color] || cardBgMap.navy

          return (
            <div
              key={`${item.title}-${index}`}
              className={`${bgClass} text-white rounded-2xl p-6 sm:p-7 text-center flex flex-col items-center shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300`}
            >
              <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center mb-4">
                <IconComponent className="w-5 h-5 text-white" strokeWidth={1.8} />
              </div>
              <h3 className="text-base sm:text-lg font-extrabold tracking-tight">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/90 mt-1.5 leading-snug">
                {item.subtitle}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}