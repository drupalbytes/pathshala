import React, { useEffect, useMemo, useState } from 'react'
import { Download, X } from 'lucide-react'
import { client } from '../../sanityClient'

export default function Achievements() {
  const [data, setData] = useState(null)
  const [activeSession, setActiveSession] = useState('ALL')
  const [selectedPoster, setSelectedPoster] = useState(null)
  const [downloadingUrl, setDownloadingUrl] = useState(null)

  useEffect(() => {
    client
      .fetch(
        `*[_type == "achievements"][0]{
          heading,
          subheading,
          description,
          allTabLabel,
          items[]{
            title,
            session,
            "posterUrl": poster.asset->url
          }
        }`
      )
      .then((res) => setData(res))
      .catch((err) => console.error('Achievements fetch error:', err))
  }, [])

  // Close popup on Escape key & lock background scroll
  useEffect(() => {
    if (!selectedPoster) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedPoster(null)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedPoster])

  const sessions = useMemo(() => {
    if (!data?.items?.length) return []
    const unique = new Set(data.items.map((item) => item.session).filter(Boolean))
    return Array.from(unique)
  }, [data])

  const filteredItems = useMemo(() => {
    if (!data?.items?.length) return []
    if (activeSession === 'ALL') return data.items
    return data.items.filter((item) => item.session === activeSession)
  }, [data, activeSession])

  const handleDownload = async (imageUrl, title) => {
    if (!imageUrl) return
    try {
      setDownloadingUrl(imageUrl)
      const response = await fetch(imageUrl)
      const blob = await response.blob()
      const blobUrl = window.URL.createObjectURL(blob)

      const link = document.createElement('a')
      const safeName = (title || 'achievement-poster')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
      const ext = blob.type.includes('png') ? 'png' : 'jpg'

      link.href = blobUrl
      link.download = `${safeName}.${ext}`
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(blobUrl)
    } catch (error) {
      console.error('Poster download failed:', error)
      window.open(imageUrl, '_blank', 'noopener,noreferrer')
    } finally {
      setDownloadingUrl(null)
    }
  }

  if (!data?.items?.length) {
    return null
  }

  const {
    heading = 'Our Achievements',
    subheading,
    description,
    allTabLabel = 'All Sessions (2022-2026)',
  } = data

  return (
    <section className="w-full py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading Area */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F3A] tracking-tight">
            {heading}
          </h2>
          {subheading && (
            <p className="text-lg sm:text-xl font-bold text-[#E8792A] mt-2">
              {subheading}
            </p>
          )}
          {description && (
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mt-8">
          <button
            type="button"
            onClick={() => setActiveSession('ALL')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer ${
              activeSession === 'ALL'
                ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-sm'
                : 'bg-white text-[#0B1F3A] border-slate-200 hover:border-[#0B1F3A]'
            }`}
          >
            {allTabLabel}
          </button>

          {sessions.map((session) => (
            <button
              key={session}
              type="button"
              onClick={() => setActiveSession(session)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer ${
                activeSession === session
                  ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-sm'
                  : 'bg-white text-[#0B1F3A] border-slate-200 hover:border-[#0B1F3A]'
              }`}
            >
              {session}
            </button>
          ))}
        </div>

        {/* Posters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mt-10">
          {filteredItems.map((item, index) => {
            const isDownloading = downloadingUrl === item.posterUrl

            return (
              <div
                key={`${item.title}-${index}`}
                className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Poster Preview Image */}
                <button
                  type="button"
                  onClick={() => setSelectedPoster(item)}
                  className="relative aspect-[3/4] w-full bg-slate-100 overflow-hidden cursor-pointer text-left"
                >
                  {item.posterUrl && (
                    <img
                      src={item.posterUrl}
                      alt={item.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  )}
                </button>

                {/* Card Body */}
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-base font-extrabold text-[#0B1F3A] leading-snug line-clamp-2">
                    {item.title}
                  </h3>

                  {/* Bottom Actions */}
                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedPoster(item)}
                      className="text-xs sm:text-sm font-bold text-[#0B1F3A] hover:text-[#E8792A] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      View Large
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownload(item.posterUrl, item.title)}
                      disabled={isDownloading}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-300 bg-[#FFF9F0] hover:bg-[#E8792A] hover:border-[#E8792A] text-xs font-semibold text-[#E8792A] hover:text-white transition-all duration-200 cursor-pointer disabled:opacity-60 whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" />
                      <span>{isDownloading ? 'Downloading...' : 'Download Poster'}</span>
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* --- Lightbox Popup Modal --- */}
      {selectedPoster && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setSelectedPoster(null)}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setSelectedPoster(null)}
            aria-label="Close modal"
            className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-white/20 hover:bg-white/35 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Modal Content */}
          <div
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[92vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image Container */}
            <div className="flex-1 overflow-auto bg-slate-100 flex items-center justify-center p-3 sm:p-5">
              <img
                src={selectedPoster.posterUrl}
                alt={selectedPoster.title}
                className="max-h-[74vh] w-auto object-contain rounded-lg shadow-md"
              />
            </div>

            {/* Bottom Info Bar */}
            <div className="bg-white border-t border-slate-200 px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                {selectedPoster.session && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#E8792A] text-white text-[11px] font-bold uppercase tracking-wide whitespace-nowrap">
                    {selectedPoster.session}
                  </span>
                )}
                <h3 className="text-base sm:text-lg font-extrabold text-[#0B1F3A]">
                  {selectedPoster.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleDownload(selectedPoster.posterUrl, selectedPoster.title)
                }
                disabled={downloadingUrl === selectedPoster.posterUrl}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1F3A] hover:bg-[#14305a] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>
                  {downloadingUrl === selectedPoster.posterUrl
                    ? 'Downloading...'
                    : 'Download High-Res'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}