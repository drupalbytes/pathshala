import React, { useState } from 'react'
import { X } from 'lucide-react'

export default function PhotoGallerySection({
  heading,
  subtitle,
  categories = [],
  photos = [],
}) {
  const [activeCategory, setActiveCategory] = useState('All Photos')
  const [selectedPhoto, setSelectedPhoto] = useState(null)

  const tabs = ['All Photos', ...categories]

  const filteredPhotos =
    activeCategory === 'All Photos'
      ? photos
      : photos.filter((photo) => photo.category === activeCategory)

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Header */}
      <div className="text-center mb-6 sm:mb-8">
        {heading && (
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight uppercase">
            {heading}
          </h2>
        )}
        {subtitle && (
          <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-8 sm:mb-10">
        {tabs.map((tab) => {
          const isActive = activeCategory === tab
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveCategory(tab)}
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

      {/* 2-Column Photo Grid */}
      {filteredPhotos.length === 0 ? (
        <div className="text-center py-12 text-sm text-slate-500">
          No photos found in this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {filteredPhotos.map((photo, index) => (
            <article
              key={`${photo.title}-${index}`}
              onClick={() => setSelectedPhoto(photo)}
              className="group bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-[#E8792A]/50 overflow-hidden flex flex-col transition-all duration-200 cursor-pointer"
            >
              <div className="aspect-[16/8.2] w-full bg-slate-100 overflow-hidden">
                {photo.imageUrl ? (
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm font-medium">
                    Image Coming Soon
                  </div>
                )}
              </div>

              <div className="p-4 sm:p-5">
                <h3 className="text-base sm:text-lg font-extrabold text-[#0B1F3A] leading-snug">
                  {photo.title}
                </h3>
                {photo.caption && (
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {photo.caption}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F3A]/80 backdrop-blur-xs"
          onClick={() => setSelectedPhoto(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-[#E8792A] text-[#0B1F3A] hover:text-white border border-slate-200 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {selectedPhoto.imageUrl && (
            <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.title}
                className="w-full max-h-[70vh] object-cover block"
            />
            )}

            <div className="p-4 sm:p-5">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFF4E5] text-[#E8792A] text-[11px] font-bold mb-1.5">
                {selectedPhoto.category}
              </span>
              <h3 className="text-lg font-extrabold text-[#0B1F3A]">
                {selectedPhoto.title}
              </h3>
              {selectedPhoto.caption && (
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  {selectedPhoto.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}