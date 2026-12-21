import React from 'react'
import { Cctv, Droplets, ShieldCheck } from 'lucide-react'

const ICONS = [Cctv, Droplets, ShieldCheck]

export default function CampusSafetyBar({ highlights = [] }) {
  if (!highlights.length) return null

  return (
    <section className="w-full bg-[#DCEBFA] border-t border-blue-200/70 py-4 sm:py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs sm:text-sm font-semibold text-[#0B1F3A]">
        {highlights.map((label, index) => {
          const Icon = ICONS[index % ICONS.length]
          return (
            <React.Fragment key={`${label}-${index}`}>
              <span className="inline-flex items-center gap-2">
                <Icon className="w-4 h-4 text-[#1E4F8A] shrink-0" />
                {label}
              </span>
              {index < highlights.length - 1 && (
                <span className="hidden sm:inline text-[#1E4F8A]/50">•</span>
              )}
            </React.Fragment>
          )
        })}
      </div>
    </section>
  )
}