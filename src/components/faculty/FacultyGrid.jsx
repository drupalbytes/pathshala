import React, { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  X,
  GraduationCap,
  Briefcase,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

const ITEMS_PER_PAGE = 8

export default function FacultyGrid({ members = [] }) {
  const [selectedMember, setSelectedMember] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.ceil(members.length / ITEMS_PER_PAGE)

  // Reset to page 1 whenever the filtered list changes
  useEffect(() => {
    setCurrentPage(1)
  }, [members.length])

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedMembers = members.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!members.length) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 text-center text-sm text-slate-500">
        No faculty members found in this category.
      </div>
    )
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 sm:mt-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {paginatedMembers.map((member, index) => (
          <div
            key={`${member.name}-${startIndex + index}`}
            className="group bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-[#E8792A]/50 overflow-hidden flex flex-col transition-all duration-200"
          >
            {/* Photo */}
            <div className="aspect-[4/4.2] w-full bg-slate-100 overflow-hidden">
              {member.photoUrl ? (
                <img
                  src={member.photoUrl}
                  alt={member.name}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm font-medium">
                  No Photo
                </div>
              )}
            </div>

            {/* Details */}
            <div className="p-4 sm:p-5 flex-1 flex flex-col">
              <h3 className="text-sm sm:text-base font-extrabold text-[#0B1F3A] leading-snug">
                {member.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                {member.role}
              </p>
              {member.qualification && (
                <p className="text-xs text-slate-500 mt-0.5">
                  {member.qualification}
                </p>
              )}

              {/* Bottom Row */}
              <div className="mt-auto pt-4 flex items-center justify-between gap-2">
                {member.experience ? (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#FFF4E5] text-[#C25E16] text-[11px] font-bold">
                    {member.experience}
                  </span>
                ) : (
                  <span />
                )}

                <button
                  type="button"
                  onClick={() => setSelectedMember(member)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#E8792A] hover:text-[#c96018] transition-colors cursor-pointer whitespace-nowrap"
                >
                  View Profile
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination (shown only when there are more than 8 members) */}
      {totalPages > 1 && (
        <nav
          aria-label="Faculty pagination"
          className="mt-10 flex items-center justify-center gap-2"
        >
          <button
            type="button"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-[#0B1F3A] hover:border-[#E8792A] hover:text-[#E8792A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Prev
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => handlePageChange(page)}
                aria-current={currentPage === page ? 'page' : undefined}
                className={`w-9 h-9 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  currentPage === page
                    ? 'bg-[#E8792A] text-white shadow-sm shadow-orange-500/20'
                    : 'bg-white text-[#0B1F3A] border border-slate-200 hover:border-[#E8792A] hover:text-[#E8792A]'
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-[#0B1F3A] hover:border-[#E8792A] hover:text-[#E8792A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </nav>
      )}

      {/* View Profile Modal */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F3A]/60 backdrop-blur-xs"
          onClick={() => setSelectedMember(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setSelectedMember(null)}
              aria-label="Close profile"
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-[#E8792A] text-[#0B1F3A] hover:text-white border border-slate-200 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 bg-slate-100">
                {selectedMember.photoUrl && (
                  <img
                    src={selectedMember.photoUrl}
                    alt={selectedMember.name}
                    className="w-full h-56 sm:h-full object-cover object-top"
                  />
                )}
              </div>

              <div className="sm:col-span-7 p-5 sm:p-6">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFF4E5] text-[#E8792A] text-[11px] font-bold mb-2">
                  {selectedMember.category}
                </span>

                <h3 className="text-xl font-extrabold text-[#0B1F3A]">
                  {selectedMember.name}
                </h3>
                <p className="text-sm font-semibold text-[#E8792A]">
                  {selectedMember.role}
                </p>

                <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                  {selectedMember.qualification && (
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-[#0B1F3A] shrink-0" />
                      <span>{selectedMember.qualification}</span>
                    </div>
                  )}
                  {selectedMember.experience && (
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-[#0B1F3A] shrink-0" />
                      <span>{selectedMember.experience}</span>
                    </div>
                  )}
                </div>

                {selectedMember.bio && (
                  <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {selectedMember.bio}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}