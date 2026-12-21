import React from 'react'

export default function FacultyFilterTabs({
  categories = [],
  activeCategory,
  onSelect,
}) {
  const tabs = ['All', ...categories]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 sm:mt-10">
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        {tabs.map((tab) => {
          const isActive = activeCategory === tab
          return (
            <button
              key={tab}
              type="button"
              onClick={() => onSelect(tab)}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-[#E8792A] text-white border-[#E8792A] shadow-sm shadow-orange-500/20'
                  : 'bg-white text-[#0B1F3A] border-slate-200 hover:border-[#E8792A]/60 hover:text-[#E8792A]'
              }`}
            >
              {tab}
            </button>
          )
        })}
      </div>
    </div>
  )
}