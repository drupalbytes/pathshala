import React, { useEffect, useState } from 'react'
import { client } from '../sanityClient'
import AcademicsBanner from '../components/academics/AcademicsBanner'
import AcademicWingsTabs from '../components/academics/AcademicWingsTabs'
import CurriculumAndSchedule from '../components/academics/CurriculumAndSchedule'
import CoCurricularClubs from '../components/academics/CoCurricularClubs'
import AdmissionsCtaBanner from '../components/academics/AdmissionsCtaBanner'

export default function AcademicsPage() {
  const [data, setData] = useState(null)

  useEffect(() => {
    client
      .fetch(
        `*[_type == "academicsPage"][0]{
          bannerTitle,
          bannerSubtitle,
          wings[]{
            tabTitle,
            classesLabel,
            heading,
            highlights,
            "imageUrl": image.asset->url
          },
          curriculumHeading,
          curriculumItems[]{ title, description },
          scheduleHeading,
          scheduleItems[]{ time, activity },
          clubsHeading,
          clubs,
          ctaTitle,
          ctaSubtitle,
          ctaButtonLabel,
          ctaButtonLink
        }`
      )
      .then((res) => setData(res))
      .catch((err) => console.error('AcademicsPage fetch error:', err))
  }, [])

  if (!data) return null

  return (
    <div className="bg-[#F8FAFC]">
      <AcademicsBanner title={data.bannerTitle} subtitle={data.bannerSubtitle} />
      <AcademicWingsTabs wings={data.wings} />
      <CurriculumAndSchedule
        curriculumHeading={data.curriculumHeading}
        curriculumItems={data.curriculumItems}
        scheduleHeading={data.scheduleHeading}
        scheduleItems={data.scheduleItems}
      />
      <CoCurricularClubs heading={data.clubsHeading} clubs={data.clubs} />
      <AdmissionsCtaBanner
        title={data.ctaTitle}
        subtitle={data.ctaSubtitle}
        buttonLabel={data.ctaButtonLabel}
        buttonLink={data.ctaButtonLink}
      />
    </div>
  )
}