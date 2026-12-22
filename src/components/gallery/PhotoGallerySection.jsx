import React, { useState, useEffect, useCallback } from 'react'
import { Images, ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function PhotoGallerySection({
  heading = 'Campus Highlights & Moments',
  label = 'Photo Collection',
  categories = [],
  photos = [],
}) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedIndex, setSelectedIndex] = useState(null)

  // Use Sanity categories if provided, otherwise derive them from photos
  const uniqueCategories =
    categories.length > 0
      ? categories
      : [...new Set(photos.map((photo) => photo.category).filter(Boolean))]

  const tabs = ['All', ...uniqueCategories]

  const filteredPhotos =
    activeCategory === 'All'
      ? photos
      : photos.filter((photo) => photo.category === activeCategory)

  const closeLightbox = useCallback(() => setSelectedIndex(null), [])

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === 0 ? filteredPhotos.length - 1 : prev - 1
    )
  }, [filteredPhotos.length])

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === filteredPhotos.length - 1 ? 0 : prev + 1
    )
  }, [filteredPhotos.length])

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (selectedIndex === null) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedIndex, closeLightbox, showPrev, showNext])

  const activePhoto =
    selectedIndex !== null ? filteredPhotos[selectedIndex] : null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Split Header: Title + Label on Left, Filter Pills on Right */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8">
        <div>
          {heading && (
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1F3A] tracking-tight">
              {heading}
            </h2>
          )}
          {label && (
            <div className="mt-1 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#E8792A]">
              <Images className="w-4 h-4 shrink-0" />
              <span>{label}</span>
            </div>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab) => {
            const isActive = activeCategory === tab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveCategory(tab)
                  setSelectedIndex(null)
                }}
                className={`px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer ${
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

      {/* 3-Column Photo Grid */}
      {filteredPhotos.length === 0 ? (
        <div className="text-center py-12 text-sm text-slate-500 bg-white rounded-2xl border border-slate-200/80">
          No photos found in this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredPhotos.map((photo, index) => (
            <button
              key={`${photo.title}-${index}`}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="group relative overflow-hidden rounded-2xl bg-slate-200 border border-slate-200/80 shadow-xs hover:shadow-lg transition-all duration-300 text-left cursor-pointer aspect-[4/3] w-full"
            >
              {photo.imageUrl ? (
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-500 text-sm font-medium bg-slate-100">
                  Image Coming Soon
                </div>
              )}

              {/* Bottom Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/90 via-[#0B1F3A]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300" />

              {/* Top-Left Category Pill */}
              {photo.category && (
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-[#0B1F3A] text-[11px] font-bold shadow-xs">
                  {photo.category}
                </span>
              )}

              {/* Top-Right Zoom Icon */}
              <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/35 group-hover:bg-[#E8792A] text-white flex items-center justify-center backdrop-blur-xs transition-all duration-300">
                <ZoomIn className="w-4 h-4" />
              </div>

              {/* Bottom Title & Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 text-white">
                <h3 className="text-sm sm:text-base font-extrabold leading-snug">
                  {photo.title}
                </h3>
                {photo.caption && (
                  <p className="text-xs text-slate-200 mt-1 line-clamp-2 leading-relaxed">
                    {photo.caption}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close photo preview"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Prev Button */}
          {filteredPhotos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                showPrev()
              }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-[#E8792A] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Active Image Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex flex-col items-center"
          >
            {activePhoto.imageUrl && (
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                className="max-h-[75vh] w-auto rounded-2xl shadow-2xl object-contain"
              />
            )}
            <div className="mt-4 text-center text-white">
              {activePhoto.category && (
                <span className="inline-block px-3 py-0.5 rounded-full bg-[#E8792A]/25 text-[#F59E0B] text-xs font-bold mb-1.5">
                  {activePhoto.category}
                </span>
              )}
              <h3 className="text-base sm:text-lg font-extrabold">
                {activePhoto.title}
              </h3>
              {activePhoto.caption && (
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  {activePhoto.caption}
                </p>
              )}
              <p className="text-xs text-slate-400 mt-2">
                {selectedIndex + 1} / {filteredPhotos.length}
              </p>
            </div>
          </div>

          {/* Next Button */}
          {filteredPhotos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                showNext()
              }}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-[#E8792A] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      )}
    </section>
  )
}