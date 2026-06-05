import React from 'react'
import Hero from '../sections/Hero'
import Features from '../sections/Features'
import Services from '../sections/Services'
import Testimonials from '../sections/Testimonials'

const Homepage = () => {
  return (
    <div className='flex flex-col'>
      <Hero />
      <Features />
      <Services />
      <Testimonials />  
    </div>
  )
}

export default Homepage
