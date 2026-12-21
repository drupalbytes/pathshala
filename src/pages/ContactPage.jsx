import React, { useEffect, useState } from 'react'
import { client } from '../sanityClient'
import ContactBanner from '../components/contact/ContactBanner'
import ContactInfoCards from '../components/contact/ContactInfoCards'
import ContactForm from '../components/contact/ContactForm'
import ContactMap from '../components/contact/ContactMap'

export default function ContactPage() {
  const [data, setData] = useState(null)

  useEffect(() => {
    client
      .fetch(
        `*[_type == "contactPage"][0]{
          bannerTitle,
          bannerSubtitle,
          infoCards[]{ heading, lines, type },
          formHeading,
          formNote,
          mapEmbedUrl
        }`
      )
      .then((res) => setData(res))
      .catch((err) => console.error('ContactPage fetch error:', err))
  }, [])

  if (!data) return null

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <ContactBanner title={data.bannerTitle} subtitle={data.bannerSubtitle} />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 sm:mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5">
            <ContactInfoCards cards={data.infoCards} />
          </div>

          <div className="lg:col-span-7">
            <ContactForm heading={data.formHeading} note={data.formNote} />
          </div>
        </div>
      </section>

      <ContactMap mapEmbedUrl={data.mapEmbedUrl} />
    </div>
  )
}