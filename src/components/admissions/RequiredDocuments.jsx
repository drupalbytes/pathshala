import React from 'react'
import { Check } from 'lucide-react'

export default function RequiredDocuments({ heading, documents = [] }) {
  if (!documents.length) return null

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-7">
      <h2 className="text-base sm:text-lg font-extrabold text-[#0B1F3A] mb-4">
        {heading}
      </h2>

      <ul className="space-y-3">
        {documents.map((doc, index) => (
          <li
            key={`${doc}-${index}`}
            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
          >
            <Check
              className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
              strokeWidth={2.5}
            />
            <span>{doc}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}