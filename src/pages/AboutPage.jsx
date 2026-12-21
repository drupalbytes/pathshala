import React, { useEffect, useState } from 'react'
import { client } from '../sanityClient'
import AboutBanner from '../components/about/AboutBanner'
import RecognitionBadge from '../components/about/RecognitionBadge'
import DirectorMessage from '../components/about/DirectorMessage'
import VisionMission from '../components/about/VisionMission'
import MilestonesHistory from '../components/about/MilestonesHistory'
import CoreValues from '../components/about/CoreValues'

export default function AboutPage() {
  const [data, setData] = useState(null)

  useEffect(() => {
    client
      .fetch(
        `*[_type == "aboutPage"][0]{
          bannerTitle,
          bannerSubtitle,
          recognitionTitle,
          recognitionSubtitle,
          directorHeading,
          "directorImageUrl": directorImage.asset->url,
          directorParagraphs,
          directorName,
          directorRole,
          visionHeading,
          visionItems[]{ title, description, icon },
          milestonesHeading,
          milestones[]{ year, title, description, color },
          valuesHeading,
          coreValues[]{ title, subtitle, icon, color }
        }`
      )
      .then((res) => setData(res))
      .catch((err) => console.error('AboutPage fetch error:', err))
  }, [])

  if (!data) return null

  return (
    <div className="bg-[#F8FAFC]">
      <AboutBanner title={data.bannerTitle} subtitle={data.bannerSubtitle} />
      <RecognitionBadge
        title={data.recognitionTitle}
        subtitle={data.recognitionSubtitle}
      />
      <DirectorMessage
        heading={data.directorHeading}
        imageUrl={data.directorImageUrl}
        paragraphs={data.directorParagraphs}
        name={data.directorName}
        role={data.directorRole}
      />
      <VisionMission heading={data.visionHeading} items={data.visionItems} />
      <MilestonesHistory
        heading={data.milestonesHeading}
        items={data.milestones}
      />
      <CoreValues heading={data.valuesHeading} items={data.coreValues} />
    </div>
  )
}