import React, { useEffect, useState } from 'react'
import { client } from '../sanityClient'
import GalleryBanner from '../components/gallery/GalleryBanner'
import UpcomingEvents from '../components/gallery/UpcomingEvents'
import PhotoGallerySection from '../components/gallery/PhotoGallerySection'

export default function GalleryPage() {
  const [data, setData] = useState(null)

  useEffect(() => {
    client
      .fetch(
        `*[_type == "galleryPage"][0]{
          bannerTitle,
          bannerSubtitle,
          eventsHeading,
          upcomingEvents[]{
            title,
            dateTimeVenue,
            description,
            iconType
          },
          galleryHeading,
          gallerySubtitle,
          categories,
          photos[]{
            title,
            caption,
            category,
            "imageUrl": image.asset->url
          }
        }`
      )
      .then((res) => setData(res))
      .catch((err) => console.error('GalleryPage fetch error:', err))
  }, [])

  if (!data) return null

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <GalleryBanner title={data.bannerTitle} subtitle={data.bannerSubtitle} />
      <UpcomingEvents heading={data.eventsHeading} events={data.upcomingEvents} />
      <PhotoGallerySection
        heading={data.galleryHeading}
        subtitle={data.gallerySubtitle}
        categories={data.categories}
        photos={data.photos}
      />
    </div>
  )
}