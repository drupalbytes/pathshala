import { useEffect, useState } from 'react'
import {
  Phone,
  Mail,
  FileText,
  Hash,
  GraduationCap,
  Moon,
  Sun,
} from 'lucide-react'
import { client } from '../../sanityClient'

function TopBar() {
  const [data, setData] = useState(null)
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark'
  })

  useEffect(() => {
    client
      .fetch(`*[_type == "topBar"][0]`)
      .then((res) => setData(res))
      .catch(console.error)
  }, [])

  // Theme ko HTML root element par apply karein
  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [isDark])

  if (!data) return null

  return (
    <div className="bg-[#0B1F3A] text-white text-xs sm:text-sm">
      <style>{`
        @keyframes notice-glow {
          0%, 100% {
            text-shadow: 0 0 0px rgba(245, 158, 11, 0);
            transform: scale(1);
          }
          50% {
            text-shadow: 0 0 12px rgba(245, 158, 11, 0.75);
            transform: scale(1.03);
          }
        }
        .animate-notice-glow {
          animation: notice-glow 2s ease-in-out infinite;
        }
        .animate-notice-glow:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col md:flex-row justify-between items-center gap-2">
        {/* Left Info Items */}
        <div className="flex flex-wrap justify-center md:justify-start items-center gap-x-4 gap-y-1 text-slate-200">
          {data.udiseCode && (
            <span className="inline-flex items-center gap-1.5">
              <Hash className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
              U-DISE: {data.udiseCode}
            </span>
          )}
          {data.regNo && (
            <span className="inline-flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
              Reg. No.: {data.regNo}
            </span>
          )}
          {data.phone && (
            <a
              href={`tel:${data.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-[#F59E0B] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
              {data.phone}
            </a>
          )}
          {data.email && (
            <a
              href={`mailto:${data.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#F59E0B] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
              {data.email}
            </a>
          )}
        </div>

        {/* Right Notice + Dark/Light Mode Button */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {data.topNoticeText && (
            <a
              href={data.topNoticeLink || '/admissions'}
              className="animate-notice-glow inline-flex items-center gap-2 font-semibold text-[#F59E0B] hover:text-amber-300 transition-colors whitespace-nowrap"
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F59E0B]" />
              </span>
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>{data.topNoticeText}</span>
            </a>
          )}

          {/* Circular Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light Mode' : 'Dark Mode'}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 flex items-center justify-center text-[#F97316] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shrink-0"
          >
            {isDark ? (
              <Sun className="w-4 h-4 transition-transform duration-300 rotate-0" strokeWidth={2} />
            ) : (
              <Moon className="w-4 h-4 transition-transform duration-300" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default TopBar