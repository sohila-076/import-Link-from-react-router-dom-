import React, { useEffect } from 'react'

import ScrollReveal from 'scrollreveal'
import {servicesData} from'./data'
const Services = () => {
    
  useEffect(() => {
    const sr = ScrollReveal({
      origin: 'top',
      distance: '60px',
      duration: 2500,
      delay: 300,
      reset: true,
    })

    sr.reveal('.services_date', {interval:100})
  }, [])
  
  return (
    <div className=' bg-white text-green-900 py-15  '>
        <h1 className='flex justify-center font-bold font-Lobster text-5xl p-10  text-yellow-600'> Services</h1>
        <div className='container w-full grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
            {/* cards*/}
          
          {servicesData.map((item, index) => (
  <div
    key={index}
    className=" services_date border border-green-900 p-5 cursor-pointer rounded-md space-y-5 hover:shadow-2xl hover:translate-y-1 duration-300"
  >
    <div className="flex items-center gap-5">
      <i className={`${item.icon} text-3xl md:text-4xl xl:text-sxl`}></i>
      <p className="md:text-lg font-bold whitespace-pre-line">{item.title}</p>
    </div>
    <p className="font-Lobster">{item.desc}</p>
  </div>
))}

            {/* cards */}

        </div>
    </div>
  )
}

export default Services