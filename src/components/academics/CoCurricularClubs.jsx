import React from 'react'
import {
  Palette,
  Music,
  Trophy,
  FlaskConical,
  BookOpen,
  Sparkles,
} from 'lucide-react'

const getClubIcon = (name = '') => {
  const lower = name.toLowerCase()

  if (lower.includes('music') || lower.includes('dance') || lower.includes('perform')) {
    return { Icon: Music, bg: 'bg-[#FDECEF]', text: 'text-[#E1063C]' }
  }
  if (lower.includes('sport') || lower.includes('yoga') || lower.includes('fitness')) {
    return { Icon: Trophy, bg: 'bg-[#ECFDF5]', text: 'text-[#047857]' }
  }
  if (lower.includes('science') || lower.includes('explorer') || lower.includes('lab') || lower.includes('stem')) {
    return { Icon: FlaskConical, bg: 'bg-[#EEF2F6]', text: 'text-[#0B1F3A]' }
  }
  if (lower.includes('read') || lower.includes('book') || lower.includes('liter')) {
    return { Icon: BookOpen, bg: 'bg-[#EEF2FF]', text: 'text-[#3730A3]' }
  }
  if (lower.includes('art') || lower.includes('craft') || lower.includes('paint')) {
    return { Icon: Palette, bg: 'bg-[#FFF6E9]', text: 'text-[#E8792A]' }
  }

  return { Icon: Sparkles, bg: 'bg-[#FFF6E9]', text: 'text-[#E8792A]' }
}

export default function CoCurricularClubs({ heading, clubs = [] }) {
  if (!clubs.length) return null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 sm:mt-14">
      <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1F3A] tracking-tight uppercase mb-5">
        {heading}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {clubs.map((club, index) => {
          const { Icon, bg, text } = getClubIcon(club)

          return (
            <div
              key={`${club}-${index}`}
              className="group bg-white rounded-xl border border-slate-200/80 shadow-xs px-4 py-3.5 flex items-center gap-3.5 hover:border-[#E8792A]/60 hover:shadow-sm transition-all duration-200"
            >
              <div
                className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110`}
              >
                <Icon className={`w-5 h-5 ${text}`} strokeWidth={1.9} />
              </div>

              <span className="text-sm font-bold text-[#0B1F3A] group-hover:text-[#E8792A] transition-colors leading-snug">
                {club}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}