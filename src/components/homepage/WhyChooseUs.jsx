import React, { useEffect, useState } from 'react'
import {
  MonitorPlay,
  BookOpen,
  ShieldCheck,
  Palette,
  Award,
  Users,
} from 'lucide-react'
import { client } from '../../sanityClient'

const iconMap = {
  monitorPlay: MonitorPlay,
  bookOpen: BookOpen,
  shieldCheck: ShieldCheck,
  palette: Palette,
  award: Award,
  users: Users,
}

export default function WhyChooseUs() {
  const [data, setData] = useState(null)

  useEffect(() => {
    client
      .fetch(
        `*[_type == "whyChooseUs"][0]{
          heading,
          items[]{
            title,
            subtitle,
            icon
          }
        }`
      )
      .then((res) => setData(res))
      .catch((err) => console.error('WhyChooseUs fetch error:', err))
  }, [])

  if (!data?.items?.length) {
    return null
  }

  return (
    <section className="w-full py-10 sm:py-14 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Centered Heading */}
        <h2 className="text-center text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight mb-8 sm:mb-10">
          {data.heading}
        </h2>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {data.items.map((item, index) => {
            const IconComponent = iconMap[item.icon] || MonitorPlay

            return (
              <div
                key={`${item.title}-${index}`}
                className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 px-5 py-6 flex items-center gap-4"
              >
                {/* Icon Box */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#FFF6E9] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <IconComponent
                    className="w-6 h-6 sm:w-7 sm:h-7 text-[#E8792A]"
                    strokeWidth={1.8}
                  />
                </div>

                {/* Text Content */}
                <div className="min-w-0">
                  <h3 className="text-base font-extrabold text-[#0B1F3A] leading-snug group-hover:text-[#E8792A] transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5 leading-snug">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}