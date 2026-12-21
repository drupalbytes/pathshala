import React from 'react'

const badgeColors = {
  navy: 'bg-[#0B1F3A]',
  orange: 'bg-[#E8792A]',
  crimson: 'bg-[#E1063C]',
  green: 'bg-[#047857]',
}

export default function MilestonesHistory({ heading, items = [] }) {
  if (!items.length) return null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 sm:mt-16">
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm px-6 py-10 sm:px-10 sm:py-12">
        <h2 className="text-center text-xl sm:text-2xl font-extrabold text-[#0B1F3A] tracking-tight uppercase mb-10">
          {heading}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <div key={`${item.year}-${index}`} className="text-center flex flex-col items-center">
              <div
                className={`w-16 h-16 rounded-full ${
                  badgeColors[item.color] || badgeColors.navy
                } text-white font-extrabold text-sm flex items-center justify-center shadow-sm mb-4`}
              >
                {item.year}
              </div>
              <h3 className="text-base font-extrabold text-[#0B1F3A]">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-[200px] leading-snug">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}