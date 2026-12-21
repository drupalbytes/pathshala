import React from 'react'

export default function FacilitiesGrid({ facilities = [] }) {
  if (!facilities.length) return null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
        {facilities.map((item, index) => (
          <article
            key={`${item.title}-${index}`}
            className="group bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-[#E8792A]/50 overflow-hidden flex flex-col transition-all duration-200"
          >
            {/* Image */}
            <div className="aspect-[16/8.2] w-full bg-slate-100 overflow-hidden">
              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm font-medium">
                  Image Coming Soon
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-5 sm:p-6">
              <h2 className="text-base sm:text-lg font-extrabold text-[#0B1F3A] leading-snug">
                {item.title}
              </h2>
              {item.description && (
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}