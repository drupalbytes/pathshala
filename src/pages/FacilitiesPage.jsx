import React, { useEffect, useState } from 'react'
import { client } from '../sanityClient'
import FacilitiesBanner from '../components/facilities/FacilitiesBanner'
import FacilitiesGrid from '../components/facilities/FacilitiesGrid'
import CampusSafetyBar from '../components/facilities/CampusSafetyBar'

export default function FacilitiesPage() {
  const [data, setData] = useState(null)

  useEffect(() => {
    client
      .fetch(
        `*[_type == "facilitiesPage"][0]{
          bannerTitle,
          bannerSubtitle,
          facilities[]{
            title,
            description,
            "imageUrl": image.asset->url
          },
          safetyHighlights
        }`
      )
      .then((res) => setData(res))
      .catch((err) => console.error('FacilitiesPage fetch error:', err))
  }, [])

  if (!data) return null

  return (
    <div className="bg-[#F8FAFC] min-h-screen flex flex-col">
      <FacilitiesBanner title={data.bannerTitle} subtitle={data.bannerSubtitle} />
      <FacilitiesGrid facilities={data.facilities} />
      <div className="mt-auto">
        <CampusSafetyBar highlights={data.safetyHighlights} />
      </div>
    </div>
  )
}