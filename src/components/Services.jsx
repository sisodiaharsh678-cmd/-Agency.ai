import React from 'react'
import assets from '../assets/assets'
import Title from './Title'

const Services = () => {

  const servicesData = [
    {
      title: 'Advertising',
      description: 'We turn bold ideas into powerful digital solutions that connect, engage...',
      icon: assets.ads_icon
    },
    {
      title: 'Content marketing',
      description: 'We help you execute your plan and deliver results',
      icon: assets.marketing_icon
    },
    {
      title: 'Content writing',
      description: 'We help you create a marketing strategy that drives results',
      icon: assets.content_icon
    },
    {
      title: 'Social media',
      description: 'We help you build a strong media presence and engage with your audience',
      icon: assets.social_icon
    },
  ]

  return (
    <div
      id='services'
      className='relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-28 text-gray-700 dark:text-white'
    >

      {/* Decorative Background */}
      <img
        src={assets.bgImage2}
        alt=''
        className='absolute -top-[110px] -left-[70px] -z-10 dark:hidden'
      />

      {/* Section Title */}
      <Title title='How can we help?' desc='From stratergy to execution, we craft digital solutions that move your business forward' />

      {/* Service Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 w-full'>
        {servicesData.map((service, index) => (
          <div
            key={index}
            className='flex flex-col items-center text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-md 
                       border border-transparent transition-all duration-300 
                       hover:border-blue-400 hover:shadow-lg cursor-pointer group'
          >
            <img
              src={service.icon}
              alt={service.title}
              className='w-16 h-16 mb-3 transition-transform duration-300 group-hover:scale-110'
            />
            <h3 className='font-semibold text-lg mb-1'>{service.title}</h3>
            <p className='text-gray-600 dark:text-gray-300 text-sm'>
              {service.description}
            </p>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Services
