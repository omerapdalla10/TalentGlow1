import React from 'react';
import Logo from '../assets/Logo.png'

function Footer() {
  return (
    <footer className="bg-white py-6 sm:py-10 px-4 sm:px-20">
      {/* Newsletter Section */}
      <div className="bg-[#0033A1] text-white mb-6 sm:mb-10 py-4 px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center rounded-xl">
        <div className="mb-3 md:mb-0 text-center md:text-left">
          <h4 className="font-bold text-lg sm:text-xl">Newsletter</h4>
          <p className="text-xs sm:text-sm">Be the first one to know about discounts, offers and events</p>
        </div>
        <form className="flex flex-col sm:flex-row items-center w-full md:w-auto max-w-md gap-2 sm:gap-0">
          <div className="relative flex-grow w-full">
            <img className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 sm:w-5 h-4 sm:h-5 text-gray-400' src="sms.png" alt="" />
            <input type="email" placeholder="Enter your email" className="py-2 pl-10 pr-4 rounded-tl-2xl rounded-bl-2xl text-gray-800 bg-white border-none focus:outline-none w-full" />
          </div>
          <button type="submit" className="bg-[#B3FE4A] text-[#0033A1] py-2 px-6 rounded-r-md font-semibold rounded-tr-3xl rounded-br-3xl hover:bg-[#B3FE4A]/90 transition w-full sm:w-auto">Submit</button>
        </form>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-start gap-6 sm:gap-8">
        {/* Intro text and Contact Info */}
        <div className="flex flex-col gap-4 sm:gap-6 w-full md:w-1/3">
          <div>
            <img className='w-32 sm:w-40' src={Logo} alt="" />
            <p className="text-gray-600 text-xs sm:text-sm mt-2 w-full md:w-[300%]">We are a lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat... <a href="#" className="text-blue-600 hover:underline">Read More</a></p>
          </div>

          {/* Contact Info */}
          <div className="flex flex-row  flex-wrap sm:flex-row gap-4 sm:gap-20 text-gray-700 text-xs sm:text-sm mt-2">
            <div className="flex items-center gap-2">
              <svg className="w-5 sm:w-6 h-5 sm:h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.134l-1.498.999a12.01 12.01 0 003.37 3.37l.999-1.498a1 1 0 011.134-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              <div className='flex flex-col gap-1'>
                <span>Tel </span>
                <span>9876543210</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 sm:w-6 h-5 sm:h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-18 4v6a2 2 0 002 2h14a2 2 0 002-2v-6m-18 0l9 5l9-5"></path></svg>
              <span>Mail unreal@outlook.com</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 sm:w-6 h-5 sm:h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              <div className='flex flex-col gap-1'>
                <span>Address </span>
                <span className='text-gray-500 text-xs sm:text-sm w-32 sm:w-40'>706 Campfire, CT 06450</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 sm:w-6 h-5 sm:h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V4a1 1 0 011-1h3a1 1 0 011 1v2m-4 0h4m-4 6h.01m-6.5-.01v.01m6.5-.01v.01m-6.5-.01v.01m6.5-.01v.01M9 20h6c0-1.559-.524-3.031-1.688-4.243L13 13l-1.312 1.757C10.524 16.969 10 18.441 10 20z"></path></svg>
              <div className='flex flex-col'>
                <span>Fax </span>
                <span className='text-gray-500 text-xs sm:text-sm w-32 sm:w-40'>+1-000-0000</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Link Columns */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 sm:gap-8 pt-6 sm:pt-10">
        {/* About Column */}
        <div>
          <h4 className="font-bold text-gray-800 mb-2 sm:mb-3 text-sm sm:text-base">About</h4>
          <ul className="flex flex-col gap-1 sm:gap-2 text-gray-600 text-xs sm:text-sm">
            <li><a href="About" className="hover:underline">About Us</a></li>
            <li><a href="#" className="hover:underline">Blog</a></li>
            <li><a href="#" className="hover:underline">Careers</a></li>
            <li><a href="#" className="hover:underline">Jobs</a></li>
            <li><a href="#" className="hover:underline">In Press</a></li>
          </ul>
        </div>
        {/* Support Column */}
        <div>
          <h4 className="font-bold text-gray-800 mb-2 sm:mb-3 text-sm sm:text-base">Support</h4>
          <ul className="flex flex-col gap-1 sm:gap-2 text-gray-600 text-xs sm:text-sm">
            <li><a href="#" className="hover:underline">Contact Us</a></li>
            <li><a href="#" className="hover:underline">Online Chat</a></li>
            <li><a href="#" className="hover:underline">Whatsapp</a></li>
            <li><a href="#" className="hover:underline">Telegram</a></li>
            <li><a href="#" className="hover:underline">Ticketing</a></li>
          </ul>
        </div>
        {/* FAQ Column */}
        <div>
          <h4 className="font-bold text-gray-800 mb-2 sm:mb-3 text-sm sm:text-base">FAQ</h4>
          <ul className="flex flex-col gap-1 sm:gap-2 text-gray-600 text-xs sm:text-sm">
            <li><a href="#" className="hover:underline">Account</a></li>
            <li><a href="#" className="hover:underline">Manage Deliveries</a></li>
            <li><a href="#" className="hover:underline">Orders</a></li>
            <li><a href="#" className="hover:underline">Payments</a></li>
            <li><a href="#" className="hover:underline">Returns</a></li>
          </ul>
        </div>
        {/* Additional FAQ Columns */}
        <div>
          <h4 className="font-bold text-gray-800 mb-2 sm:mb-3 text-sm sm:text-base">FAQ</h4>
          <ul className="flex flex-col gap-1 sm:gap-2 text-gray-600 text-xs sm:text-sm">
            <li><a href="#" className="hover:underline">Account</a></li>
            <li><a href="#" className="hover:underline">Manage Deliveries</a></li>
            <li><a href="#" className="hover:underline">Orders</a></li>
            <li><a href="#" className="hover:underline">Payments</a></li>
            <li><a href="#" className="hover:underline">Returns</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-gray-800 mb-2 sm:mb-3 text-sm sm:text-base">FAQ</h4>
          <ul className="flex flex-col gap-1 sm:gap-2 text-gray-600 text-xs sm:text-sm">
            <li><a href="#" className="hover:underline">Account</a></li>
            <li><a href="#" className="hover:underline">Manage Deliveries</a></li>
            <li><a href="#" className="hover:underline">Orders</a></li>
            <li><a href="#" className="hover:underline">Payments</a></li>
            <li><a href="#" className="hover:underline">Returns</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-gray-800 mb-2 sm:mb-3 text-sm sm:text-base">FAQ</h4>
          <ul className="flex flex-col gap-1 sm:gap-2 text-gray-600 text-xs sm:text-sm">
            <li><a href="#" className="hover:underline">Account</a></li>
            <li><a href="#" className="hover:underline">Manage Deliveries</a></li>
            <li><a href="#" className="hover:underline">Orders</a></li>
            <li><a href="#" className="hover:underline">Payments</a></li>
            <li><a href="#" className="hover:underline">Returns</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 mt-6 sm:mt-10 pt-4 sm:pt-6 text-xs sm:text-sm text-gray-600 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex flex-wrap justify-center gap-4">
          <a href="About" className="hover:underline">About us</a>
          <a href="Contact" className="hover:underline">Contact</a>
          <a href="#" className="hover:underline">Privacy policy</a>
          <a href="#" className="hover:underline">Sitemap</a>
          <a href="#" className="hover:underline">Terms of Use</a>
        </div>
        <div>© 2025, All Rights Reserved</div>
      </div>
    </footer>
  );
}

export default Footer;