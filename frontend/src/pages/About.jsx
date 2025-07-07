import React from 'react'
import AboutIMG from '../assets/about.png'

function About() {
  return (
    <div className="container mx-auto py-4 sm:py-7 px-4 sm:px-6 bg-white">
      {/* Header Section */}
      <div className="text-center mb-8 sm:mb-14">
        <span className="bg-[#0033A1]/20 text-[#0033A1] text-base sm:text-lg font-semibold px-4 sm:px-6 py-0.5 rounded-full">About us</span>
        <h2 className="text-2xl sm:text-4xl font-semibold mt-4 sm:mt-5 text-gray-900 mb-4 sm:mb-6 px-4 sm:px-35">More than a platform — we're a movement Redefining hows <span className='text-[#0033A1]'>Talent Meets Opportunity</span></h2>
      </div>

      {/* Hero Section */}
      <div className="relative max-w-5xl h-64 sm:h-96 mx-auto mb-8 sm:mb-16 rounded-lg overflow-hidden shadow-lg">
        <img src={AboutIMG} alt="Hero" className="w-full h-full object-cover" />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <img src="Play.png" alt="" className='w-20 sm:w-32 h-20 sm:h-32 text-gray-500 cursor-pointer' />
          <p className='text-white absolute bottom-6 sm:bottom-10 font-semibold text-base sm:text-xl'>See how we helped Groover to grow 11x faster</p>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="flex flex-wrap justify-center sm:justify-around text-center mb-12 sm:mb-20 gap-4 sm:gap-0">
        <div className="p-3 sm:p-4">
          <p className="text-3xl sm:text-4xl font-bold text-[#0033A1]">89%</p>
          <p className="text-gray-600 text-xs sm:text-sm">Satisfaction Rate</p>
        </div>
        <div className="p-3 sm:p-4 relative">
          <div className="absolute bg-white rounded-lg shadow-md p-2 sm:p-3" style={{ bottom: 'calc(80% + 8px)', left: '50%', transform: 'translateX(-50%)' }}>
            <p className="text-base sm:text-lg font-bold text-gray-900 text-nowrap">Never Miss</p>
            <p className="text-gray-600 text-xs sm:text-sm text-nowrap">Another Job</p>
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-[10px] mt w-0 h-0 border-l-[10px] border-r-[10px] border-t-[10px] border-l-transparent border-r-transparent border-t-white"></div>
          </div>
          <p className="text-3xl sm:text-4xl font-bold text-[#0033A1]">2k+</p>
          <p className="text-gray-600 text-xs sm:text-sm">Jobs Filled</p>
        </div>
        <div className="p-3 sm:p-4">
          <p className="text-3xl sm:text-4xl font-bold text-[#0033A1]">120+</p>
          <p className="text-gray-600 text-xs sm:text-sm">Companies Hired</p>
        </div>
        <div className="p-3 sm:p-4">
          <p className="text-3xl sm:text-4xl font-bold text-[#0033A1]">90%</p>
          <p className="text-gray-600 text-xs sm:text-sm">Happy Clients</p>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="mb-12 sm:mb-16 px-4 sm:px-10">
        <h3 className="text-2xl sm:text-3xl text-center font-semibold text-gray-900 mb-6 sm:mb-10">The values that drive <br /> everything we do</h3>
        <div className="flex flex-col md:flex-row flex-wrap justify-center gap-4 sm:gap-8">
          {/* Value Cards */}
          <div className="bg-[#EAF1FF] rounded-br-[30%] rounded-tl-[30%] rounded-tr-xl rounded-bl-xl p-4 sm:p-6 max-w-sm flex flex-col items-center text-center shadow-sm flex-1 min-w-[250px]">
            <div className="bg-white rounded-full p-3 sm:p-4 mb-3 sm:mb-4">
              <img src="heart.png" alt="" className='w-6 sm:w-8 h-6 sm:h-8 text-white' />
            </div>
            <h4 className="text-lg sm:text-xl font-semibold text-[#0033A1] mb-2">Empathy First</h4>
            <p className="text-[#94979C] text-xs sm:text-sm">We design, build, and support with the user in mind, ensuring a positive and intuitive experience for all.</p>
          </div>
          {/* Repeat similar structure for other value cards */}
          <div className="bg-[#EAF1FF] rounded-br-[30%] rounded-tl-[30%] rounded-tr-xl rounded-bl-xl p-4 sm:p-6 max-w-sm flex flex-col items-center text-center shadow-sm flex-1 min-w-[250px]">
            <div className="bg-white rounded-full p-3 sm:p-4 mb-3 sm:mb-4">
              <img src="SVG (3).png" alt="" className='w-6 sm:w-8 h-6 sm:h-8 text-white' />
            </div>
            <h4 className="text-lg sm:text-xl font-semibold text-[#0033A1] mb-2">Innate Ability</h4>
            <p className="text-[#94979C] text-xs sm:text-sm">Committed to continuously learning and improving, pushing boundaries to deliver cutting-edge solutions.</p>
          </div>
          <div className="bg-[#EAF1FF] rounded-br-[30%] rounded-tl-[30%] rounded-tr-xl rounded-bl-xl p-4 sm:p-6 max-w-sm flex flex-col items-center text-center shadow-sm flex-1 min-w-[250px]">
            <div className="bg-white rounded-full p-3 sm:p-4 mb-3 sm:mb-4">
              <img src="SVG (4).png" alt="" className='w-6 sm:w-8 h-6 sm:h-8 text-white' />
            </div>
            <h4 className="text-lg sm:text-xl font-semibold text-[#0033A1] mb-2">Foster Community</h4>
            <p className="text-[#94979C] text-xs sm:text-sm">Building a supportive and inclusive environment where everyone feels valued and empowered to grow together.</p>
          </div>
          <div className="bg-[#EAF1FF] rounded-br-[30%] rounded-tl-[30%] rounded-tr-xl rounded-bl-xl p-4 sm:p-6 max-w-sm flex flex-col items-center text-center shadow-sm flex-1 min-w-[250px]">
            <div className="bg-white rounded-full p-3 sm:p-4 mb-3 sm:mb-4">
              <img src="SVG (5).png" alt="" className='w-6 sm:w-8 h-6 sm:h-8 text-white' />
            </div>
            <h4 className="text-lg sm:text-xl font-semibold text-[#0033A1] mb-2">Pursue Excellence</h4>
            <p className="text-[#94979C] text-xs sm:text-sm">Committed to delivering high-quality services and results, striving for continuous improvement in all we do.</p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="mb-12 sm:mb-16">
        <h3 className="text-xl sm:text-2xl font-bold text-center text-gray-900 mb-6 sm:mb-8">The values that drive <br /> <span>everything we do</span></h3>
        <div className="flex justify-center">
          <div className="bg-[#B3FE4A] px-6 sm:px-14 w-[90vw] max-w-6xl p-4 sm:p-5 text-blue-900 rounded-[50px] flex flex-col items-center justify-center text-center">
            <p className="text-[#0033A1] text-xs sm:text-sm font-semibold tracking-widest uppercase mt-2 sm:mt-3 mb-6 sm:mb-8">Our Mission</p>
            <p className="text-gray-900 text-xl sm:text-3xl font-medium text-center max-w-6xl mx-auto leading-snug mb-8 sm:mb-12">To be the world's most trusted and intelligent platform where talent and opportunity converge, creating a future where work is more fulfilling, equitable</p>
            <button className="bg-[#0033A1] text-white mb-4 sm:mb-6 hover:bg-blue-800 font-bold py-3 sm:py-4 px-8 sm:px-10 rounded-full transition duration-300 flex items-center gap-2 text-sm sm:text-base">
              Contact Us 
              <svg className="w-4 sm:w-5 h-4 sm:h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-8 sm:py-16 bg-white px-4 sm:px-10">
        <div className="text-center mb-3 sm:mb-4">
          <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">Testimonials</span>
        </div>
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8 sm:mb-12">What People Say About Us.</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
          {/* Testimonial Cards */}
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
            <div className="mb-3 sm:mb-4 text-yellow-500">★★★★★</div>
            <p className="text-gray-700 text-xs sm:text-sm mb-3 sm:mb-4">calendar app has been a <span className='font-bold'>lifesaver!</span> I used to forget important events, but now I'm <span className='font-bold'>always on top of my schedule.</span></p>
            <div className="flex items-center">
              <img className="w-8 sm:w-10 h-8 sm:h-10 rounded-full mr-3 sm:mr-4" src="https://via.placeholder.com/150" alt="Avatar" />
              <div>
                <p className="font-semibold text-gray-900 text-sm sm:text-base">Sophie Moore</p>
                <p className="text-gray-600 text-xs sm:text-sm">Head of marketing</p>
              </div>
            </div>
          </div>
          {/* Repeat similar structure for other testimonial cards */}
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
            <div className="mb-3 sm:mb-4 text-yellow-500">★★★★★</div>
            <p className="text-gray-700 text-xs sm:text-sm mb-3 sm:mb-4">I love how <span className='font-bold'>user-friendly</span> this app is! It's so easy to add events and set reminders, and it's made my<span className='font-bold'> life so much more organized.</span></p>
            <div className="flex items-center">
              <img className="w-8 sm:w-10 h-8 sm:h-10 rounded-full mr-3 sm:mr-4" src="https://via.placeholder.com/150" alt="Avatar" />
              <div>
                <p className="font-semibold text-gray-900 text-sm sm:text-base">Sophie More</p>
                <p className="text-gray-600 text-xs sm:text-sm">CTO of Lambda</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
            <div className="mb-3 sm:mb-4 text-yellow-500">★★★★★</div>
            <p className="text-gray-700 text-xs sm:text-sm mb-3 sm:mb-4">This app has <span className='font-bold'>saved me so much time and stress!</span> I used to constantly forget important dates, but now I can stay on top of everything. <span className='font-bold'>You should test it!</span></p>
            <div className="flex items-center">
              <img className="w-8 sm:w-10 h-8 sm:h-10 rounded-full mr-3 sm:mr-4" src="https://via.placeholder.com/150" alt="Avatar" />
              <div>
                <p className="font-semibold text-gray-900 text-sm sm:text-base">Adam Gwadyr</p>
                <p className="text-gray-600 text-xs sm:text-sm">Entrepreneur</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About