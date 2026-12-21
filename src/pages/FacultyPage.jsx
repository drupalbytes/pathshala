import React, { useEffect, useState } from 'react'
import { client } from '../sanityClient'
import FacultyBanner from '../components/faculty/FacultyBanner'
import FacultyFilterTabs from '../components/faculty/FacultyFilterTabs'
import FacultyGrid from '../components/faculty/FacultyGrid'
import JoinTeamBanner from '../components/faculty/JoinTeamBanner'

export default function FacultyPage() {
  const [data, setData] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    client
      .fetch(
        `*[_type == "facultyPage"][0]{
          bannerTitle,
          bannerSubtitle,
          categories,
          members[]{
            name,
            role,
            qualification,
            experience,
            category,
            bio,
            "photoUrl": photo.asset->url
          },
          joinHeading,
          joinText,
          joinEmail
        }`
      )
      .then((res) => setData(res))
      .catch((err) => console.error('FacultyPage fetch error:', err))
  }, [])

  if (!data) return null

  const filteredMembers =
    activeCategory === 'All'
      ? data.members || []
      : (data.members || []).filter((m) => m.category === activeCategory)

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <FacultyBanner title={data.bannerTitle} subtitle={data.bannerSubtitle} />

      <FacultyFilterTabs
        categories={data.categories || []}
        activeCategory={activeCategory}
        onSelect={setActiveCategory}
      />

      <FacultyGrid members={filteredMembers} />

      <JoinTeamBanner
        heading={data.joinHeading}
        text={data.joinText}
        email={data.joinEmail}
      />
    </div>
  )
}