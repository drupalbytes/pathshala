import { useEffect, useState } from 'react'
import { Download, ClipboardEdit } from 'lucide-react'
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

  const words = data.headline ? data.headline.split(' ') : []

  return (
    <section className="relative w-full min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex items-center overflow-hidden bg-slate-900">
      <style>{`
        /* 1. Slow Cinematic Background Zoom */
        @keyframes ken-burns {
          0% {
            transform: scale(1);
          }
          100% {
            transform: scale(1.08);
          }
        }

        /* 2. Word-by-Word Masked Slide-Up */
        @keyframes word-reveal {
          0% {
            opacity: 0;
            transform: translateY(115%) rotateX(-25deg);
            filter: blur(4px);
          }
          100% {
            opacity: 1;
            transform: translateY(0) rotateX(0);
            filter: blur(0);
          }
        }

        /* 3. Shimmer Sweep Across Headline */
        @keyframes title-shimmer {
          0% {
            background-position: -200% center;
          }
          100% {
            background-position: 200% center;
          }
        }

        /* 4. Animated Underline Bar */
        @keyframes line-expand {
          0% {
            transform: scaleX(0);
            opacity: 0;
          }
          100% {
            transform: scaleX(1);
            opacity: 1;
          }
        }

        /* 5. General Fade-Up */
        @keyframes hero-fade-up {
          0% {
            opacity: 0;
            transform: translateY(22px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-ken-burns {
          animation: ken-burns 18s ease-out forwards;
        }

        .animate-word {
          display: inline-block;
          opacity: 0;
          background: linear-gradient(
            90deg,
            #ffffff 0%,
            #ffffff 38%,
            #fde68a 50%,
            #f59e0b 55%,
            #ffffff 68%,
            #ffffff 100%
          );
          background-size: 220% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation:
            word-reveal 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards,
            title-shimmer 5s linear 1.2s infinite;
        }

        .animate-accent-line {
          transform-origin: left center;
          opacity: 0;
          animation: line-expand 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.75s forwards;
        }

        .animate-hero-subtitle {
          opacity: 0;
          animation: hero-fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.85s forwards;
        }

        .animate-hero-cta {
          opacity: 0;
          animation: hero-fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1.05s forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-ken-burns,
          .animate-word,
          .animate-accent-line,
          .animate-hero-subtitle,
          .animate-hero-cta {
            opacity: 1;
            transform: none;
            filter: none;
            animation: none;
            -webkit-text-fill-color: #ffffff;
          }
        }
      `}</style>

      {/* Background Image with Slow Zoom */}
      {data.backgroundImage && (
        <img
          src={urlFor(data.backgroundImage).width(1920).quality(85).url()}
          alt={data.headline || 'Pathshala School Campus'}
          className="animate-ken-burns absolute inset-0 w-full h-full object-cover object-center"
        />
      )}

      {/* Dark Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/20"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-2xl">
          {data.headline && (
            <>
              <h1
                aria-label={data.headline}
                className="text-3xl sm:text-5xl lg:text-[46px] font-black tracking-tight leading-[1.15] drop-shadow-sm flex flex-wrap gap-x-2.5 sm:gap-x-3"
                style={{ perspective: '600px' }}
              >
                {words.map((word, index) => (
                  <span key={`${word}-${index}`} className="overflow-hidden inline-block pb-1">
                    <span
                      className="animate-word"
                      style={{
                        animationDelay: `${0.08 * index}s, ${1.2 + 0.08 * index}s`,
                      }}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </h1>

              {/* Sleek Animated Accent Line */}
              <div
                aria-hidden="true"
                className="animate-accent-line mt-4 h-1 w-24 sm:w-28 rounded-full bg-gradient-to-r from-[#E87A1E] via-[#F59E0B] to-transparent"
              />
            </>
          )}

          {data.subtitle && (
            <p className="animate-hero-subtitle mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-slate-200 font-medium leading-relaxed">
              {data.subtitle}
            </p>
          )}

          <div className="animate-hero-cta mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            {/* 1. Download Admission Form (Orange) */}
            <a
              href="/Pathshala-Registration-Form.pdf"
              download="Pathshala-Registration-Form.pdf"
              className="group inline-flex items-center justify-center gap-2 bg-[#E87A1E] hover:bg-[#d36c16] text-white font-semibold text-sm sm:text-base px-6 py-3 rounded-lg shadow-lg shadow-[#E87A1E]/25 hover:shadow-[#E87A1E]/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 text-center"
            >
              <Download className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-y-0.5" />
              Download Admission Form
            </a>

            {/* 2. Apply for Admissions Test (Dark) */}
            {data.primaryCtaLabel && (
              <a
                href={data.primaryCtaLink || '/admissions'}
                className="group inline-flex items-center justify-center gap-2 bg-slate-900/90 hover:bg-slate-800 border border-white/20 hover:border-[#F59E0B]/60 text-white font-semibold text-sm sm:text-base px-6 py-3 rounded-lg shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 text-center"
              >
                <ClipboardEdit className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:scale-110" />
                {data.primaryCtaLabel}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroBanner