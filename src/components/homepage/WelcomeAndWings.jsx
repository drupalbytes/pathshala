import React, { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { client } from '../../sanityClient'

export default function WelcomeAndWings() {
  const [data, setData] = useState(null)

  useEffect(() => {
    client
      .fetch(
        `*[_type == "welcomeAndWings"][0]{
          welcomeTitle,
          "directorImageUrl": directorImage.asset->url,
          directorName,
          directorRole,
          quote,
          welcomeDescription,
          readMoreLabel,
          readMoreLink,
          wingsTitle,
          wingsSubtitle,
          viewCurriculumLabel,
          viewCurriculumLink,
          wings[]{
            "imageUrl": image.asset->url,
            badge,
            classesLabel,
            title,
            description,
            linkLabel,
            linkUrl
          }
        }`
      )
      .then((res) => setData(res))
      .catch((err) => console.error('WelcomeAndWings fetch error:', err))
  }, [])

  if (!data) return null

  const {
    welcomeTitle,
    directorImageUrl,
    directorName,
    directorRole,
    quote,
    welcomeDescription,
    readMoreLabel = 'Read More',
    readMoreLink = '/about',
    wingsTitle,
    wingsSubtitle,
    viewCurriculumLabel = 'View Curriculum',
    viewCurriculumLink = '/academics',
    wings = [],
  } = data

  return (
    <section className="w-full py-10 sm:py-14 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* --- Left Column: Welcome Card --- */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-7 flex flex-col">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1F3A] tracking-tight">
              {welcomeTitle}
            </h2>

            {/* Director Profile */}
            <div className="flex items-center gap-3.5 mt-5">
              {directorImageUrl && (
                <img
                  src={directorImageUrl}
                  alt={directorName || 'Director'}
                  className="w-14 h-14 rounded-full object-cover border border-slate-200 shrink-0"
                />
              )}
              <div>
                <div className="text-base font-bold text-[#0B1F3A] leading-snug">
                  {directorName}
                </div>
                {directorRole && (
                  <div className="text-sm text-slate-500">{directorRole}</div>
                )}
              </div>
            </div>

            {/* Mission Quote Box */}
            {quote && (
              <blockquote className="mt-5 bg-slate-50 border-l-4 border-[#0B1F3A] rounded-r-xl px-4 py-3.5 text-sm italic text-slate-700 leading-relaxed">
                &ldquo;{quote}&rdquo;
              </blockquote>
            )}

            {/* Description */}
            {welcomeDescription && (
              <p className="mt-5 text-sm text-slate-600 leading-relaxed">
                {welcomeDescription}
              </p>
            )}

            {/* Bottom Read More Link */}
            <div className="mt-auto pt-6">
              <a
                href={readMoreLink}
                className="inline-flex items-center text-sm font-semibold text-[#E8792A] hover:text-[#d3671e] transition-colors"
              >
                {readMoreLabel}
              </a>
            </div>
          </div>

          {/* --- Right Column: Our Academic Wings --- */}
          <div className="lg:col-span-8 flex flex-col">
            {/* Header Row */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1F3A] tracking-tight">
                  {wingsTitle}
                </h2>
                {wingsSubtitle && (
                  <p className="text-sm text-slate-500 mt-1">{wingsSubtitle}</p>
                )}
              </div>

              {viewCurriculumLabel && (
                <a
                  href={viewCurriculumLink}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E8792A] hover:bg-[#d3671e] text-sm font-semibold text-white shadow-md shadow-orange-500/20 hover:shadow-lg transition-all duration-200 whitespace-nowrap shrink-0"
                >
                  <span>{viewCurriculumLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              )}
            </div>

            {/* Wing Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 flex-1">
              {wings.map((wing, index) => (
                <div
                  key={`${wing.title}-${index}`}
                  className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
                >
                  {/* Card Image with Zoom + Overlay Effect */}
                  <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                    {wing.imageUrl && (
                      <img
                        src={wing.imageUrl}
                        alt={wing.title || 'Academic Wing'}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                      />
                    )}

                    {/* Subtle Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    {wing.badge && (
                      <span className="absolute top-3 left-3 bg-white/95 text-[#0B1F3A] text-[11px] font-semibold px-2.5 py-0.5 rounded-full shadow-sm z-10">
                        {wing.badge}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex flex-col flex-1">
                    {wing.classesLabel && (
                      <div className="text-[11px] font-bold tracking-wider uppercase text-[#E8792A]">
                        {wing.classesLabel}
                      </div>
                    )}
                    <h3 className="text-lg font-extrabold text-[#0B1F3A] mt-1 group-hover:text-[#E8792A] transition-colors duration-300">
                      {wing.title}
                    </h3>
                    <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                      {wing.description}
                    </p>

                    {/* Card Footer Link */}
                    <a
                      href={wing.linkUrl || '/academics'}
                      className="mt-auto pt-5 flex items-center justify-between border-t border-slate-100 text-sm font-bold text-[#0B1F3A] group-hover:text-[#E8792A] transition-colors duration-300"
                    >
                      <span>{wing.linkLabel || 'Explore Wing'}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}