import React from 'react'
import { Headphones, Calendar, MapPin, Phone } from 'lucide-react'

export default function AdmissionsHelpDesk({
  heading,
  timings,
  address,
  phone,
}) {
  if (!heading) return null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 sm:mt-12 pb-14 sm:pb-20">
      <div className="bg-[#FFF4E5] border border-amber-200 rounded-2xl px-5 py-5 sm:px-7 sm:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-[#E8792A] text-white flex items-center justify-center shrink-0">
            <Headphones className="w-5 h-5" />
          </div>

          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-[#0B1F3A]">
              {heading}
            </h3>
            <div className="mt-1 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-4 gap-y-1 text-xs text-slate-600">
              {timings && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#E8792A] shrink-0" />
                  {timings}
                </span>
              )}
              {address && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#E8792A] shrink-0" />
                  {address}
                </span>
              )}
            </div>
          </div>
        </div>

        {phone && (
          <a
            href={`tel:${phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center justify-center gap-2 bg-[#0B1F3A] hover:bg-[#132f55] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-lg shadow-sm transition-all whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 text-[#F59E0B]" />
            {phone}
          </a>
        )}
      </div>
    </section>
  )
}