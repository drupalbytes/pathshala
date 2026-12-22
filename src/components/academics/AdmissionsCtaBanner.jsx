import React from 'react'
import { Download, ChevronRight } from 'lucide-react'

export default function AdmissionsCtaBanner({
  title,
  subtitle,
  buttonLabel = 'Download Registration Form',
  buttonLink = '/Pathshala-Registration-Form.pdf',
}) {
  if (!title) return null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 sm:mt-12 pb-14 sm:pb-20">
      <style>{`
        @keyframes chevron-pulse {
          0%, 100% {
            opacity: 0.2;
            transform: translateX(0);
          }
          50% {
            opacity: 1;
            transform: translateX(4px);
          }
        }
        .chevron-wave {
          animation: chevron-pulse 1.5s ease-in-out infinite;
        }
        @keyframes line-shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
        .animate-line-shimmer {
          background: linear-gradient(
            90deg,
            rgba(232, 121, 42, 0.08) 0%,
            rgba(232, 121, 42, 0.55) 50%,
            rgba(232, 121, 42, 0.08) 100%
          );
          background-size: 200% 100%;
          animation: line-shimmer 2.2s linear infinite;
        }
      `}</style>

      <div className="bg-gradient-to-r from-[#FFF6E9] via-[#FFF9F2] to-[#FFF1DF] border border-amber-200/90 rounded-2xl px-6 py-6 sm:px-8 sm:py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-xs">
        {/* Left Text */}
        <div className="shrink-0">
          <h3 className="text-base sm:text-lg font-extrabold text-[#0B1F3A]">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {subtitle}
            </p>
          )}
        </div>

        {/* Middle Modern Flowing Line + Chevron Wave (Desktop) */}
        <div
          aria-hidden="true"
          className="hidden lg:flex flex-1 items-center gap-3 px-6"
        >
          {/* Sleek Shimmering Gradient Track */}
          <div className="h-[2px] flex-1 rounded-full animate-line-shimmer" />

          {/* Sequential Pulsing Chevrons */}
          <div className="flex items-center -space-x-2.5 text-[#E8792A]">
            {[0, 1, 2, 3].map((idx) => (
              <ChevronRight
                key={idx}
                className="w-5 h-5 chevron-wave"
                strokeWidth={2.5}
                style={{ animationDelay: `${idx * 0.18}s` }}
              />
            ))}
          </div>

          {/* Short Shimmering Track */}
          <div className="h-[2px] w-10 rounded-full animate-line-shimmer" />
        </div>

        {/* Right Button: Download Registration Form PDF */}
        <a
          href="/Pathshala-Registration-Form.pdf"
          download="Pathshala-Registration-Form.pdf"
          className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#E8792A] hover:bg-[#d3671e] text-white text-sm font-semibold shadow-sm hover:shadow-md hover:shadow-orange-500/20 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5" />
          <span>Download Registration Form</span>
        </a>
      </div>
    </section>
  )
}