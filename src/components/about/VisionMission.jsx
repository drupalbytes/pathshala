import React from 'react'
import { BookOpen, Flame, Cpu } from 'lucide-react'

const iconConfig = {
  bookOpen: {
    Icon: BookOpen,
    bg: 'bg-[#FFF6E9]',
    text: 'text-[#E8792A]',
  },
  flame: {
    Icon: Flame,
    bg: 'bg-[#FFF4ED]',
    text: 'text-[#D97706]',
  },
  cpu: {
    Icon: Cpu,
    bg: 'bg-[#EEF2F6]',
    text: 'text-[#0B1F3A]',
  },
}

export default function VisionMission({ heading, items = [] }) {
  if (!items.length) return null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 sm:mt-16">
      <h2 className="text-center text-xl sm:text-2xl font-extrabold text-[#0B1F3A] tracking-tight uppercase mb-8">
        {heading}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        {items.map((item, index) => {
          const { Icon, bg, text } = iconConfig[item.icon] || iconConfig.bookOpen

          return (
            <div
              key={`${item.title}-${index}`}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow p-6 sm:p-7 text-center flex flex-col items-center"
            >
              <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center mb-4`}>
                <Icon className={`w-6 h-6 ${text}`} strokeWidth={1.8} />
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#0B1F3A]">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
                {item.description}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}