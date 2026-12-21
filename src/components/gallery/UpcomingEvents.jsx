import React from 'react'
import { Calendar, Award, Atom, Star } from 'lucide-react'

const ICON_MAP = {
  calendar: Calendar,
  award: Award,
  atom: Atom,
  star: Star,
}

export default function UpcomingEvents({ heading, events = [] }) {
  if (!events.length) return null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-12 pb-6">
      {heading && (
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1F3A] text-center mb-6 sm:mb-8">
          {heading}
        </h2>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        {events.map((event, index) => {
          const Icon = ICON_MAP[event.iconType] || Calendar
          return (
            <div
              key={`${event.title}-${index}`}
              className="bg-[#FFF9F0] border border-amber-200/80 rounded-2xl p-5 sm:p-6 shadow-xs hover:shadow-md hover:border-[#E8792A]/60 transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm sm:text-base font-extrabold text-[#0B1F3A] leading-snug">
                  {event.title}
                </h3>
                <Icon
                  className="w-5 h-5 text-[#E8792A] shrink-0 mt-0.5"
                  strokeWidth={2}
                />
              </div>

              {event.dateTimeVenue && (
                <p className="mt-1.5 text-xs font-semibold text-slate-600">
                  {event.dateTimeVenue}
                </p>
              )}

              {event.description && (
                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {event.description}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}