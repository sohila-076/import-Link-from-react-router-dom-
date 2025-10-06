import React from 'react'
import Navbar from './Navbar'
import HeroSection from './HeroSection'
import Servicesection from'./servicssection'
import  Slider from './Slider'
import Footer from'./Footer.jsx'
const Home = () => {
  return (
    <div>
  
    <HeroSection/>
    <Servicesection className="p-20"/>
    <Slider/>

    </div>
  )
}

export default Home