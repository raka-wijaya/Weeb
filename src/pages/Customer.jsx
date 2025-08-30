import React from 'react'
import Image from '../assets/Customer/Shapes (1).svg'
import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function Customer() {
  const Navigate = useNavigate();

  const TargetingCustomer = () => {
    Navigate('/how_targeting');
  };

  return (
<div className='container mx-auto px-4 py-5 sm:px-6 lg:px-8'>
      <div className='bg-[#0f172a] p-8 sm:p-12'>
        <div className='flex flex-col md:flex-row justify-between items-center md:items-start gap-12'>
          <div className='flex flex-col gap-6 text-center md:text-left md:w-1/2 lg:w-2/3'>
            <h1 className='text-3xl font-bold text-white'>Customers</h1>
            <h2 className='text-4xl sm:text-5xl font-extrabold leading-tight'>
              <span className='text-[#C084FC]'>Target</span>
              <span className='text-white'> customers with our powerful AI kit</span>
            </h2>
            <p className='text-white text-base leading-relaxed'>
              Scelerisque auctor dolor diam tortor, fames faucibus non interdum nunc. Ultrices nibh sapien elit gravida ac, rutrum molestie adipiscing lacinia.
            </p>
            <div className='flex justify-center md:justify-start'>
              <button onAbort={TargetingCustomer} className='flex items-center gap-2 text-white font-semibold py-2 group'>
                How Targeting Customers Works
                <span className='transition-transform duration-300 group-hover:translate-x-1'>
                  <ArrowRight size={20} />
                </span>
              </button>
            </div>
          </div>
          <div className='md:w-1/2 lg:w-1/3 flex justify-center items-center'>
            <img src={Image} alt="Geometric Shapes" className="w-full h-auto max-w-xs md:max-w-md hidden md:flex" />
          </div>

        </div>
      </div>
    </div>
  )
}

export default Customer