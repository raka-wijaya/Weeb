import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
      setIsOpen(!isOpen);
    }
    const Navigate = useNavigate();

    const HandleLogin = () => {
    Navigate('/signin ');
    }

    const HandleSignup = () => {
      Navigate('/signup');
    }
  return (
    <nav className="flex items-center justify-between bg-slate-800 fixed top-0 left-0 right-0 text-white py-4 px-8 md:px-16 font-sans">
      <div className="text-2xl font-bold">weeb</div>
      
      <ul className="hidden md:flex space-x-10">
        <li><a href="/about" className="font-semibold hover:text-[#a4a4f8] transition-colors duration-300">About Us</a></li>
        <li><a href="/solutions" className="font-semibold hover:text-[#a4a4f8] transition-colors duration-300">Solutions</a></li>
        <li><a href="/pricing" className="font-semibold hover:text-[#a4a4f8] transition-colors duration-300">Pricing</a></li>
        <li><a href="/resources" className="font-semibold hover:text-[#a4a4f8] transition-colors duration-300">Resources</a></li>
      </ul>

      <div className="hidden md:flex items-center space-x-4">
        <button onClick={HandleLogin} className="px-6 py-2 rounded-lg font-semibold bg-transparent hover:text-[#a4a4f8] transition-colors durasion-300 text-white">
          Sign In 
        </button>
        <button className="px-6 py-2 rounded-lg font-semibold bg-[#6a35ff] hover:bg-[#7a48ff] transition-colors duration-300 text-white">
          Sign Up
        </button>
      </div>
      {/* Tombol Menu Mobile */}
      <div className="md:hidden">
        <button onClick={toggleMenu} className="text-white text-2xl">
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

          <div className={`fixed top-0 left-0 h-full w-full bg-slate-800 transition-transform duration-300 z-40 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="flex justify-end p-8">
            <button onClick={toggleMenu} className="text-white text-3xl">✕</button>
          </div>
          <div className="flex flex-col items-center justify-center flex-grow">
            <ul className="flex flex-col items-center space-y-6 text-xl">
              <li><a href="/about" onClick={toggleMenu} className="font-semibold hover:text-[#a4a4f8]">About Us</a></li>
              <li><a href="/solutions" onClick={toggleMenu} className="font-semibold hover:text-[#a4a4f8]">Solutions</a></li>
              <li><a href="/pricing" onClick={toggleMenu} className="font-semibold hover:text-[#a4a4f8]">Pricing</a></li>
              <li><a href="/resources" onClick={toggleMenu} className="font-semibold hover:text-[#a4a4f8]">Resources</a></li>
            </ul>
            <div className="flex flex-col space-y-4 mt-8">
              <button onClick={HandleLogin} className="px-6 py-2 rounded-lg font-semibold bg-transparent hover:bg-[#6a35ff] hover:border-[#6a35ff] transition-colors durasion-300 text-white border border-white">
                Log In
              </button>
              <button onClick={HandleSignup} className="px-6 py-2 rounded-lg font-semibold bg-[#6a35ff] hover:bg-[#7a48ff] transition-colors duration-300 text-white">
                Join Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;