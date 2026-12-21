import React from 'react'
import { Award } from 'lucide-react'

export default function RecognitionBadge({ title, subtitle }) {
  if (!title) return null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 sm:mt-10">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-amber-200 shadow-sm overflow-hidden">
        {/* Top Navy-to-Amber Gradient Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#0B1F3A] via-[#1E3A5F] to-[#F59E0B]" />

        <div className="px-5 py-5 sm:px-8 sm:py-6 flex items-center justify-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#FFF6E9] border border-amber-200 flex items-center justify-center shrink-0">
            <Award className="w-6 h-6 text-[#E8792A]" strokeWidth={1.8} />
          </div>
          <div className="text-left">
            <h2 className="text-sm sm:text-base font-extrabold text-[#0B1F3A]">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5 break-all sm:break-normal">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}