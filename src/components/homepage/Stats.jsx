import React, { useEffect, useState } from 'react'
import {
  Award,
  GraduationCap,
  UserCheck,
  Users,
  BookOpen,
  Trophy,
} from 'lucide-react'
import { client } from '../../sanityClient'

const iconMap = {
  award: Award,
  graduationCap: GraduationCap,
  userCheck: UserCheck,
  users: Users,
  bookOpen: BookOpen,
  trophy: Trophy,
}

export default function Stats() {
  const [data, setData] = useState(null)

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

  if (!data?.items?.length) {
    return null
  }

  return (
    <section className="w-full py-8 sm:py-10 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {data.items.map((item, index) => {
            const IconComponent = iconMap[item.icon] || Award

            return (
              <div
                key={`${item.label}-${index}`}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow px-5 py-6 flex items-center gap-4"
              >
                {/* Icon Box */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#FFF6E9] flex items-center justify-center shrink-0">
                  <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 text-[#E8792A]" strokeWidth={1.8} />
                </div>

                {/* Text Content */}
                <div className="min-w-0">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] leading-tight tracking-tight">
                    {item.value}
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