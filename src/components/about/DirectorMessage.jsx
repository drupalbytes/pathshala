import React from 'react'

export default function DirectorMessage({
  heading,
  imageUrl,
  paragraphs = [],
  name,
  role,
}) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 sm:mt-10">
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Director Photo */}
          <div className="lg:col-span-5">
            {imageUrl && (
              <div className="overflow-hidden rounded-2xl bg-slate-100 aspect-[4/3] sm:aspect-square lg:aspect-[4/3]">
                <img
                  src={imageUrl}
                  alt={name || 'Director'}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            )}
          </div>

          {/* Message Content */}
          <div className="lg:col-span-7">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1F3A] tracking-tight uppercase">
              {heading}
            </h2>

            <div className="mt-4 space-y-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              {paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>

            <div className="mt-6">
              <div className="text-base font-extrabold text-[#0B1F3A]">{name}</div>
              {role && <div className="text-xs sm:text-sm text-slate-500">{role}</div>}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}