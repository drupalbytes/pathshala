import React, { useEffect, useRef, useState } from 'react'
import {
  Award,
  GraduationCap,
  UserCheck,
  Users,
  BookOpen,
  Trophy,
} from 'lucide-react'
import { client } from '../../sanityClient'

const iconConfig = {
  award: {
    Icon: Award,
    bg: 'bg-orange-50',
    color: 'text-[#E8792A]',
  },
  graduationCap: {
    Icon: GraduationCap,
    bg: 'bg-blue-50',
    color: 'text-blue-600',
  },
  userCheck: {
    Icon: UserCheck,
    bg: 'bg-emerald-50',
    color: 'text-emerald-600',
  },
  users: {
    Icon: Users,
    bg: 'bg-indigo-50',
    color: 'text-indigo-600',
  },
  bookOpen: {
    Icon: BookOpen,
    bg: 'bg-rose-50',
    color: 'text-rose-600',
  },
  trophy: {
    Icon: Trophy,
    bg: 'bg-amber-50',
    color: 'text-amber-600',
  },
}

// Fallback cycle if Sanity icon name is missing or duplicated
const fallbackThemes = [
  { bg: 'bg-orange-50', color: 'text-[#E8792A]' },
  { bg: 'bg-blue-50', color: 'text-blue-600' },
  { bg: 'bg-emerald-50', color: 'text-emerald-600' },
  { bg: 'bg-indigo-50', color: 'text-indigo-600' },
]

function AnimatedCounter({ value = '', duration = 1800, start = false }) {
  const str = String(value)

  const match = str.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/)
  const prefix = match ? match[1] : ''
  const target = match ? parseFloat(match[2]) : null
  const suffix = match ? match[3] : ''

  const ratioMatch = str.match(/^(\d+:\s*)(\d+)(.*)$/)
  const finalPrefix = ratioMatch ? ratioMatch[1] : prefix
  const finalTarget = ratioMatch ? parseFloat(ratioMatch[2]) : target
  const finalSuffix = ratioMatch ? ratioMatch[3] : suffix

  const hasDecimal = String(finalTarget ?? '').includes('.')
  const [displayValue, setDisplayValue] = useState(finalTarget !== null ? 0 : str)

  useEffect(() => {
    if (!start || finalTarget === null || Number.isNaN(finalTarget)) return

    let startTime = null
    let frameId

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)

      const eased = 1 - Math.pow(1 - progress, 3)
      const current = eased * finalTarget

      setDisplayValue(hasDecimal ? current.toFixed(1) : Math.floor(current))

      if (progress < 1) {
        frameId = requestAnimationFrame(animate)
      } else {
        setDisplayValue(finalTarget)
      }
    }

    frameId = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(frameId)
  }, [start, finalTarget, duration, hasDecimal])

  if (finalTarget === null) {
    return <span>{str}</span>
  }

  return (
    <span>
      {finalPrefix}
      {displayValue}
      {finalSuffix}
    </span>
  )
}

export default function Stats() {
  const [data, setData] = useState(null)
  const [inView, setInView] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    client
      .fetch(
        `*[_type == "stats"][0]{
          items[]{
            value,
            label,
            icon
          }
        }`
      )
      .then((res) => setData(res))
      .catch((err) => console.error('Stats fetch error:', err))
  }, [])

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [data])

  if (!data?.items?.length) {
    return null
  }

  return (
    <section ref={sectionRef} className="w-full py-8 sm:py-10 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {data.items.map((item, index) => {
            const config = iconConfig[item.icon]
            const IconComponent = config?.Icon || Award
            const theme =
              config || fallbackThemes[index % fallbackThemes.length]

            return (
              <div
                key={`${item.label}-${index}`}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow px-5 py-6 flex items-center gap-4"
              >
                {/* Colorful Icon Box */}
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl ${theme.bg} flex items-center justify-center shrink-0`}
                >
                  <IconComponent
                    className={`w-6 h-6 sm:w-7 sm:h-7 ${theme.color}`}
                    strokeWidth={1.8}
                  />
                </div>

                {/* Text Content */}
                <div className="min-w-0">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] leading-tight tracking-tight tabular-nums">
                    <AnimatedCounter
                      value={item.value}
                      duration={1800}
                      start={inView}
                    />
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5 leading-snug">
                    {item.label}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}