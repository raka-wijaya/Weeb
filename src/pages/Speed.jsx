import React from 'react'
import Image from '../assets/Speed/Desktop 2.svg'

function Speed() {
  return (
    <div className='container mx-auto px-4 py-5 sm:px-6 lg:px-8'>
        <div className='bg-[#0f172a] p-8 sm:p-12'>
            <div className='flex flex-col md:flex-row justify-between items-center md:items-start gap-12'>
          <div className='flex flex-col gap-6 text-center md:text-left md:w-1/2 lg:w-2/3'>
            <h1 className='text-3xl font-bold text-white'>Powerful</h1>
            <h2 className='text-4xl sm:text-5xl font-extrabold leading-tight'>
              <span className='text-white'>All the tools you can imagine</span>
            </h2>
            <p className='text-white text-base leading-relaxed'>
              Scelerisque auctor dolor diam tortor, fames faucibus non interdum nunc. Ultrices nibh sapien elit gravida ac, rutrum molestie adipiscing lacinia.
            </p>
          </div>
          <div className='md:w-1/2 lg:w-1/3 flex justify-center items-center'>
            <img src={Image} alt="Geometric Shapes" className="w-full h-auto max-w-xs md:max-w-md hidden md:flex" />
          </div>

        </div>
      </div>
    </div>
  )
}

export default Speed