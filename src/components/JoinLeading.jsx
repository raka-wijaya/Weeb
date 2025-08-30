import React from 'react';
import Image from '../assets/JoinLeanding/Logo-grey.svg';
import Image1 from '../assets/JoinLeanding/Logo-grey (1).svg';
import Image2 from '../assets/JoinLeanding/Logo-grey (2).svg';
import Image3 from '../assets/JoinLeanding/Logo-grey (3).svg';
import Image4 from '../assets/JoinLeanding/Logo-grey (4).svg';

function JoinLeading() {
  const PatnerLogo = [
    { id: 1, image: Image, alt: 'Logo SmartFinder' },
    { id: 2, image: Image1, alt: 'Logo Zoomerr' },
    { id: 3, image: Image2, alt: 'Logo SHELLS' },
    { id: 4, image: Image3, alt: 'Logo WAVES' },
    { id: 5, image: Image4, alt: 'Logo ArtVenue' },
  ];

  return (
    <div className='container mx-auto px-4 py-10 sm:px-6 lg:px-8'>
      <div className='bg-[#0f172a] text-white py-12'>
        <div className='flex flex-col justify-center items-center text-center'>
          <h1 className='font-bold text-3xl md:text-4xl lg:text-5xl mb-12'>
            Join Leading Companies
          </h1>
          
          <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 place-items-center'>
            {PatnerLogo.map(logo => (
              <img
                key={logo.id}
                src={logo.image}
                alt={logo.alt}
                className="w-full h-auto max-w-[120px]"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default JoinLeading;