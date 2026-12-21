import React, { useState } from 'react'

export default function AcademicWingsTabs({ wings = [] }) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (!wings.length) return null

  const activeWing = wings[activeIndex] || wings[0]

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 sm:mt-10">
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 sm:p-6 lg:p-8">
        {/* Top Wing Switcher Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {wings.map((wing, index) => {
            const isActive = index === activeIndex

            return (
              <button
                key={`${wing.tabTitle}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`rounded-xl px-4 py-3.5 text-center border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#E8792A] border-[#E8792A] text-white shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-[#0B1F3A] hover:border-[#E8792A]/60 hover:bg-orange-50/40'
                }`}
              >
                <div className="text-sm sm:text-base font-bold leading-snug">
                  {wing.tabTitle}
                </div>
                {wing.classesLabel && (
                  <div
                    className={`text-xs mt-0.5 ${
                      isActive ? 'text-white/90' : 'text-slate-500'
                    }`}
                  >
                    {wing.classesLabel}
                  </div>
                )}
              </button>
            )
          })}
        </div>

        {/* Active Wing Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center mt-8">
          {/* Left: Highlights List */}
          <div className="lg:col-span-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1F3A] tracking-tight">
              {activeWing.heading}
            </h2>

            <div className="mt-5 flex flex-col gap-3">
              {activeWing.highlights?.map((item, idx) => (
                <div
                  key={`${item}-${idx}`}
                  className="bg-white border border-slate-200/80 rounded-xl px-4 py-3.5 text-sm font-semibold text-[#0B1F3A] shadow-xs hover:border-[#E8792A]/50 transition-colors"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Classroom Image */}
          <div className="lg:col-span-6">
            {activeWing.imageUrl && (
              <div className="overflow-hidden rounded-2xl bg-slate-100 aspect-[4/3] shadow-sm">
                <img
                  src={activeWing.imageUrl}
                  alt={activeWing.tabTitle}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}