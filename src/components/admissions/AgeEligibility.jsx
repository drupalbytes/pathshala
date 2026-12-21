import React from 'react'

export default function AgeEligibility({ heading, rows = [] }) {
  if (!rows.length) return null

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-7">
      <h2 className="text-base sm:text-lg font-extrabold text-[#0B1F3A] mb-4">
        {heading}
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500">
              <th className="py-2.5 pr-4 font-semibold">Class</th>
              <th className="py-2.5 font-semibold">Recommended Age Bracket</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/80">
            {rows.map((row, index) => (
              <tr key={`${row.classWing}-${index}`}>
                <td className="py-3 pr-4 font-bold text-[#0B1F3A]">
                  {row.classWing}
                </td>
                <td className="py-3 text-slate-600 whitespace-nowrap">
                  {row.ageBracket}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}