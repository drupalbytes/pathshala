import React from 'react'

export default function ContactMap({ mapEmbedUrl }) {
  if (!mapEmbedUrl) return null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 sm:mt-10 pb-14 sm:pb-20">
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <iframe
          title="Pathshala Preparatory School Location"
          src={mapEmbedUrl}
          className="w-full h-[320px] sm:h-[380px] border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  )
}