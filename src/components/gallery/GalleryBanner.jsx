import React from 'react'
import { Link } from 'react-router-dom'

export default function GalleryBanner({ title, subtitle }) {
  return (
    <section className="w-full bg-gradient-to-b from-[#FFF7EC] to-[#FFFBF5] border-b border-amber-100/80 py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <div className="text-xs sm:text-sm font-medium text-slate-500 mb-3">
          <Link to="/" className="hover:text-[#E8792A] transition-colors">
            Home
          </Link>
          <span className="mx-2 text-slate-400">&gt;</span>
          <span className="text-[#0B1F3A] font-semibold">Gallery &amp; Events</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B1F3A] tracking-tight uppercase">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}