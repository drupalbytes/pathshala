import React from 'react'
import { Users } from 'lucide-react'

export default function JoinTeamBanner({ heading, text, email }) {
  if (!heading && !email) return null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 sm:mt-12 pb-14 sm:pb-20">
      <div className="bg-[#FFF9F0] border border-amber-200/90 rounded-2xl px-5 py-4 sm:px-7 sm:py-5 flex flex-wrap items-center justify-center gap-2 text-center text-xs sm:text-sm shadow-xs">
        <Users className="w-4 h-4 text-[#E8792A] shrink-0" />
        <span className="font-extrabold text-[#0B1F3A]">{heading}</span>
        <span className="text-slate-600">{text}</span>
        {email && (
          <a
            href={`mailto:${email}`}
            className="font-bold text-[#E8792A] underline underline-offset-2 hover:text-[#c96018] transition-colors"
          >
            {email}
          </a>
        )}
      </div>
    </section>
  )
}