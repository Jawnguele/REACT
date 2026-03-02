import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Services from './Components/Services'
import Services2 from './Components/Services2'
import Doctors from './Components/Doctors'
import Testimonials from './Components/Testimonials'
import Blog from './Components/Blog'
import Faq from './Components/Faq'
import Contact from './Components/Contact'
import Footer from './Components/Footer'

const App = () => {
  return (
    <>
    <Navbar />
    <Hero />
    <Services />
    <Services2 />
    <Doctors />
    <Testimonials />
    <Blog />
    <Faq />
    <Contact />
    <Footer />
    </>
  )
}

export default App