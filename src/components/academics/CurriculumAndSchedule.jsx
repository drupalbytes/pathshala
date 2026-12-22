import React from 'react'
import { BookOpen, FlaskConical, ShieldCheck, Sparkles } from 'lucide-react'

const getCurriculumStyle = (title = '', index = 0) => {
  const lower = title.toLowerCase()

  if (lower.includes('literacy') || lower.includes('language') || lower.includes('read')) {
    return {
      Icon: BookOpen,
      iconBg: 'bg-[#FFF6E9]',
      iconText: 'text-[#E8792A]',
      accentBar: 'from-[#E8792A] to-amber-400',
    }
  }
  if (lower.includes('experiential') || lower.includes('hand') || lower.includes('activit')) {
    return {
      Icon: FlaskConical,
      iconBg: 'bg-[#EEF2F6]',
      iconText: 'text-[#0B1F3A]',
      accentBar: 'from-[#0B1F3A] to-slate-500',
    }
  }
  if (lower.includes('assessment') || lower.includes('stress') || lower.includes('feedback')) {
    return {
      Icon: ShieldCheck,
      iconBg: 'bg-[#ECFDF5]',
      iconText: 'text-[#047857]',
      accentBar: 'from-[#047857] to-emerald-400',
    }
  }

  const fallbacks = [
    {
      Icon: BookOpen,
      iconBg: 'bg-[#FFF6E9]',
      iconText: 'text-[#E8792A]',
      accentBar: 'from-[#E8792A] to-amber-400',
    },
    {
      Icon: FlaskConical,
      iconBg: 'bg-[#EEF2F6]',
      iconText: 'text-[#0B1F3A]',
      accentBar: 'from-[#0B1F3A] to-slate-500',
    },
    {
      Icon: Sparkles,
      iconBg: 'bg-[#EEF2FF]',
      iconText: 'text-[#3730A3]',
      accentBar: 'from-[#3730A3] to-indigo-400',
    },
  ]

  return fallbacks[index % fallbacks.length]
}

export default function CurriculumAndSchedule({
  curriculumHeading,
  curriculumItems = [],
}) {
  if (!curriculumItems.length) return null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 sm:mt-16">
      {curriculumHeading && (
        <div className="mb-6">
          <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1F3A] tracking-tight uppercase">
            {curriculumHeading}
          </h2>
          <div className="mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-[#E8792A] to-amber-400" />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {curriculumItems.map((item, index) => {
          const { Icon, iconBg, iconText, accentBar } = getCurriculumStyle(
            item.title,
            index
          )

          return (
            <div
              key={`${item.title}-${index}`}
              className="group relative bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 overflow-hidden hover:border-[#E8792A]/50 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              {/* Top Gradient Accent Bar */}
              <div
                aria-hidden="true"
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${accentBar} opacity-80 group-hover:opacity-100 transition-opacity`}
              />

              {/* Icon + Number Badge */}
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className={`w-6 h-6 ${iconText}`} strokeWidth={1.9} />
                </div>

                <span className="text-xs font-extrabold text-slate-300 group-hover:text-[#E8792A]/70 tracking-wider transition-colors">
                  0{index + 1}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-extrabold text-[#0B1F3A] group-hover:text-[#E8792A] transition-colors">
                {item.title}
              </h3>

              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                {item.description}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}