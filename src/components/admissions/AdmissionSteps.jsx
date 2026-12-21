import React from 'react'

export default function AdmissionSteps({ steps = [] }) {
  if (!steps.length) return null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 sm:mt-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {steps.map((step, index) => (
          <div
            key={`${step.stepNumber}-${index}`}
            className="bg-[#FFF9F0] border border-amber-200/80 rounded-2xl p-5 sm:p-6 shadow-xs hover:shadow-md hover:border-[#E8792A]/60 transition-all duration-200"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#E8792A] text-white text-xs font-extrabold mb-3.5">
              {step.stepNumber || `0${index + 1}`}
            </span>
            <h3 className="text-sm sm:text-[15px] font-extrabold text-[#0B1F3A] leading-snug">
              {step.title}
            </h3>
            {step.description && (
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {step.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}