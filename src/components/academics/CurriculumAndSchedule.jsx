import React from 'react'

export default function CurriculumAndSchedule({
  curriculumHeading,
  curriculumItems = [],
  scheduleHeading,
  scheduleItems = [],
}) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 sm:mt-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: NEP 2020 Curriculum */}
        <div className="lg:col-span-6">
          <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1F3A] tracking-tight uppercase mb-5">
            {curriculumHeading}
          </h2>

          <div className="flex flex-col gap-4">
            {curriculumItems.map((item, index) => (
              <div
                key={`${item.title}-${index}`}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 hover:border-[#E8792A]/50 transition-colors"
              >
                <h3 className="text-sm sm:text-base font-extrabold text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Daily Class Schedule */}
        <div className="lg:col-span-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-7">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1F3A] tracking-tight uppercase mb-5">
              {scheduleHeading}
            </h2>

            <div className="divide-y divide-slate-200">
              {scheduleItems.map((row, index) => (
                <div
                  key={`${row.time}-${index}`}
                  className="py-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm"
                >
                  <span className="font-bold text-[#0B1F3A] whitespace-nowrap">
                    {row.time}
                  </span>
                  <span className="text-slate-600 text-right">
                    {row.activity}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}