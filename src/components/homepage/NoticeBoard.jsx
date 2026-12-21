import React, { useEffect, useState } from 'react'
import { Megaphone } from 'lucide-react'
import { client } from '../../sanityClient'

export default function NoticeBoard() {
  const [data, setData] = useState(null)

  useEffect(() => {
    client
      .fetch(
        `*[_type == "noticeBoard"][0]{
          label,
          notices,
          isVisible
        }`
      )
      .then((res) => setData(res))
      .catch((err) => console.error('NoticeBoard fetch error:', err))
  }, [])

  if (!data || data.isVisible === false || !data.notices?.length) {
    return null
  }

  const { label = 'NOTICE BOARD:', notices = [] } = data

  return (
    <div className="w-full bg-white border-b-2 border-[#E8792A] overflow-hidden">
      <style>{`
        @keyframes notice-marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .notice-marquee-track {
          display: flex;
          width: max-content;
          animation: notice-marquee 25s linear infinite;
        }
        .notice-marquee-wrapper:hover .notice-marquee-track {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-11 flex items-center gap-3 sm:gap-4">
        {/* Static Left Label */}
        <div className="flex items-center gap-2 shrink-0 bg-white z-10 pr-2">
          <Megaphone className="w-4 h-4 text-[#E8792A] shrink-0" />
          <span className="text-xs sm:text-sm font-bold tracking-wide text-[#E8792A] uppercase whitespace-nowrap">
            {label}
          </span>
        </div>

        {/* Scrolling Marquee Container */}
        <div className="relative flex-1 overflow-hidden notice-marquee-wrapper">
          <div className="notice-marquee-track">
            {/* First Copy */}
            <div className="flex items-center shrink-0">
              {notices.map((notice, index) => (
                <span
                  key={`notice-a-${index}`}
                  className="inline-flex items-center text-xs sm:text-sm font-medium text-[#1E293B] whitespace-nowrap"
                >
                  <span>{notice}</span>
                  <span className="mx-3 text-slate-400">•</span>
                </span>
              ))}
            </div>

            {/* Duplicate Copy for Seamless Loop */}
            <div className="flex items-center shrink-0" aria-hidden="true">
              {notices.map((notice, index) => (
                <span
                  key={`notice-b-${index}`}
                  className="inline-flex items-center text-xs sm:text-sm font-medium text-[#1E293B] whitespace-nowrap"
                >
                  <span>{notice}</span>
                  <span className="mx-3 text-slate-400">•</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}