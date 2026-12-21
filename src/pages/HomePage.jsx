import React from 'react'
import HeroBanner from '../components/homepage/HeroBanner'
import NoticeBoard from '../components/homepage/NoticeBoard'
import Stats from '../components/homepage/Stats'
import WelcomeAndWings from '../components/homepage/WelcomeAndWings'
import WhyChooseUs from '../components/homepage/WhyChooseUs'
import Achievements from '../components/homepage/Achievements'
import Testimonials from '../components/homepage/Testimonials'

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <NoticeBoard />
      <Stats />
      <WelcomeAndWings />
      <WhyChooseUs />
      <Achievements />
      <Testimonials />
    </>
  )
}