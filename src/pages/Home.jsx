import React from 'react';
import Image from '../assets/Hero/Desktop (hero).svg'
import Join from '../components/JoinLeading'
import Discover from './Discover';
import PowerFull from './PowerFull';
import Customer from './Customer';
import Speed from './Speed';
import Footer from '../components/Footer'
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const Navigate = useNavigate();

  const HandleJoin = () => {
    Navigate('/join');
  };

  const HandleView = () => {
    Navigate('/view_demo');
  };
  return (
    <>
    <section className="bg-[#0f172a] text-white text-center py-20 px-8 md:px-16">
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4">
        Design Faster & <span className="text-[#a4a4f8]">Better</span>
      </h1>
      <p className="max-w-xl mx-auto text-base md:text-lg mb-8">
        Sit elit feugiat turpis sed integer accumsan turpis. Sed suspendisse nec lorem mauris.
        Pharetra, eu imperdiet ipsum ultrices amet, dui sit suspendisse.
      </p>
      <div className="flex justify-center gap-4 sm:flex-row">
        <button onClick={HandleJoin} className="px-8 py-3 rounded-lg font-semibold bg-[#6a35ff] hover:bg-[#6a35ff] transition-colors durasion-300 text-white">
          Sign In 
        </button>
        <button onClick={HandleView} className="px-8 py-3 rounded-lg font-semibold bg-transparent hover:bg-[#6a35ff] hover:border-[#6a35ff] transition-colors durasion-300 text-white border border-white">
          View Demo
        </button>
      </div>
      <div className='mt-12'>
      <img src={Image} alt="" className='mx-auto w-full md:w-3/4 lg:w-2/3 h-auto hidden md:flex'/>
      </div>
    <Join/>
    <Discover/>
    <PowerFull/>
    <Customer/>
    <Speed/>
    </section>
    <Footer/>
    </>
  );
};

export default Hero;