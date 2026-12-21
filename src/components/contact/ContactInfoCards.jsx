import React from 'react'

export default function ContactInfoCards({ cards = [] }) {
  if (!cards.length) return null

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      {cards.map((card, index) => (
        <div
          key={`${card.heading}-${index}`}
          className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6 hover:border-[#E8792A]/40 transition-colors"
        >
          <h3 className="text-xs sm:text-[13px] font-extrabold text-[#0B1F3A] uppercase tracking-wide mb-2">
            {card.heading}
          </h3>

          <div className="space-y-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
            {(card.lines || []).map((line, i) => {
              if (card.type === 'phone') {
                return (
                  <p key={i}>
                    <a
                      href={`tel:${line.replace(/\s+/g, '')}`}
                      className="hover:text-[#E8792A] transition-colors font-medium"
                    >
                      {line}
                    </a>
                  </p>
                )
              }
              if (card.type === 'email') {
                return (
                  <p key={i}>
                    <a
                      href={`mailto:${line.trim()}`}
                      className="hover:text-[#E8792A] transition-colors font-medium"
                    >
                      {line}
                    </a>
                  </p>
                )
              }
              return <p key={i}>{line}</p>
            })}
          </div>
        </div>
      ))}
    </div>
  )
}