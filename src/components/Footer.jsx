import React from 'react';
import { FaYoutube, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 text-[#525252]">
          <div className="flex-shrink-0 mb-8 md:mb-0">
            <h1 className="text-4xl font-extrabold text-[#282828]">weeb</h1>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 lg:gap-24 text-sm font-medium">
            <div className="flex flex-col gap-3">
              <h2 className="text-black font-semibold uppercase mb-2">Product</h2>
              <a href="/pricing" className="hover:text-black">Pricing</a>
              <a href="/overview" className="hover:text-black">Overview</a>
              <a href="/browse" className="hover:text-black">Browse</a>
              <a href="/accessibility" className="hover:text-black">Accessibility</a>
              <a href="/five" className="hover:text-black">Five</a>
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="text-black font-semibold uppercase mb-2">Solutions</h2>
              <a href="/brainstorming" className="hover:text-black">Brainstorming</a>
              <a href="/ideation" className="hover:text-black">Ideation</a>
              <a href="/wireframing" className="hover:text-black">Wireframing</a>
              <a href="/research" className="hover:text-black">Research</a>
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="text-black font-semibold uppercase mb-2">Resources</h2>
              <a href="/help" className="hover:text-black">Help Center</a>
              <a href="/blog" className="hover:text-black">Blog</a>
              <a href="/tutorials" className="hover:text-black">Tutorials</a>
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="text-black font-semibold uppercase mb-2">Company</h2>
              <a href="/about" className="hover:text-black">About</a>
              <a href="/press" className="hover:text-black">Press</a>
              <a href="/events" className="hover:text-black">Events</a>
              <a href="/careers" className="hover:text-black">Careers</a>
            </div>
          </div>
        </div>
        <hr className="my-8 border-gray-300" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-[#525252]">
          <span>© 2023 Weeb, Inc. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="https://accounts.google.com/signin/v2/identifier?service=youtube"><FaYoutube size={20} className="text-gray-600 hover:text-black transition-colors" /></a>
            <a href="https://www.facebook.com/login"><FaFacebookF size={20} className="text-gray-600 hover:text-black transition-colors" /></a>
            <a href="https://twitter.com/login"><FaTwitter size={20} className="text-gray-600 hover:text-black transition-colors" /></a>
            <a href="https://www.instagram.com/accounts/login"><FaInstagram size={20} className="text-gray-600 hover:text-black transition-colors" /></a>
            <a href="https://www.linkedin.com/login"><FaLinkedinIn size={20} className="text-gray-600 hover:text-black transition-colors" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;