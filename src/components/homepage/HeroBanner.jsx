import { useEffect, useState } from 'react'
import { client, urlFor } from '../../sanityClient'

function HeroBanner() {
  const [data, setData] = useState(null)

  useEffect(() => {
    client
      .fetch(`*[_type == "heroBanner"][0]`)
      .then((res) => setData(res))
      .catch(console.error)
  }, [])

  if (!data) return null

  return (
    <section className="relative w-full min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex items-center overflow-hidden bg-slate-900">
      {/* Background Image */}
      {data.backgroundImage && (
        <img
          src={urlFor(data.backgroundImage).width(1920).quality(85).url()}
          alt={data.headline || 'Pathshala School Campus'}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      )}

      {/* Dark Gradient Overlay (keeps text crisp on mobile & desktop) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/20"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-2xl">
          {data.headline && (
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black uppercase tracking-tight text-white leading-[1.08] drop-shadow-sm">
              {data.headline}
            </h1>
          )}

          {data.subtitle && (
            <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-slate-200 font-medium leading-relaxed">
              {data.subtitle}
            </p>
          )}

          {(data.primaryCtaLabel || data.secondaryCtaLabel) && (
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              {data.primaryCtaLabel && (
                <a
                  href={data.primaryCtaLink || '/admissions'}
                  className="inline-flex items-center justify-center bg-[#E87A1E] hover:bg-[#d36c16] text-white font-semibold text-sm sm:text-base px-6 py-3 rounded-lg shadow-md transition-colors text-center"
                >
                  {data.primaryCtaLabel}
                </a>
              )}

              {data.secondaryCtaLabel && (
                <a
                  href={data.secondaryCtaLink || '/campus-tour'}
                  className="inline-flex items-center justify-center bg-white hover:bg-slate-100 text-slate-900 font-semibold text-sm sm:text-base px-6 py-3 rounded-lg shadow-md transition-colors text-center"
                >
                  {data.secondaryCtaLabel}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default HeroBanner