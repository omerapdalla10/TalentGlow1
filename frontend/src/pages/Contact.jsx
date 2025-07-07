import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faPhone, faLocationDot, faBars, faTimes } from '@fortawesome/free-solid-svg-icons'
import { faXTwitter, faLinkedin, faFacebookF } from '@fortawesome/free-brands-svg-icons'
import { Link } from 'react-router-dom'
import imgLogo from '../assets/Logo.png'

function Contact() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return <>
    <div className='relative'>
      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className='fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden' onClick={toggleMenu}></div>
      )}

      {/* Navigation Bar */}
      <div className='flex justify-between pt-4 sm:pt-5 px-4 sm:px-24 items-center bg-gradient-to-t from-[#0033A1]/5 to-[#0033A1]/5 bg-gradient-to-b from-[#0033A1]/5 to-[#0033A1]/5'>
        <div className='mb-4 sm:mb-0'> 
          <Link to="/Home"><img className='w-[80px] sm:w-[100px]' src={imgLogo} alt="OIM ONU Migration Logo" /></Link> 
        </div>

        {/* Hamburger Menu Button */}
        <button 
          className='lg:hidden text-gray-700 p-2'
          onClick={toggleMenu}
        >
          <FontAwesomeIcon icon={isMenuOpen ? faTimes : faBars} className='text-5xl' />
        </button>

        {/* Desktop Navigation */}
        <div className='hidden lg:flex items-center'>
          <ul className='flex px-5 gap-7 mt-2 text-gray-700'>
            <Link to="/Home"><li className='text-[#000000] text-sm sm:text-base'>Home</li></Link>
            <Link to="/Pricing"><li className='text-[#000000] text-sm sm:text-base'>Pricing</li></Link>
            <Link to="/About"><li className='text-[#000000] text-sm sm:text-base'>About</li></Link>
            <Link to="/Contact"><li className='text-[#0033A1] text-sm sm:text-base'>Contact</li></Link>
          </ul>
          <div className='flex gap-2 sm:gap-0'>
            <button onClick={() => navigate('/login')} className='bg-[#B3FE4A] hover:bg-[#B3FE4A]/90 transition duration-200 px-3 sm:px-4 py-1 text-sm sm:text-base text-black rounded-3xl'>Find a Job</button>
            <button onClick={() => navigate('/login')} className='bg-[#0033A1] sm:ml-5 hover:bg-[#0033A1]/90 transition duration-200 px-3 sm:px-4 py-1 text-sm sm:text-base text-white rounded-3xl'>Hire a Talent</button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 lg:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className='p-4'>
          <div className='flex justify-end mb-4'>
            <button onClick={toggleMenu} className='text-gray-700 p-2'>
              <FontAwesomeIcon icon={faTimes} className='text-5xl' />
            </button>
          </div>
          <ul className='space-y-4'>
            <Link to="/Home" onClick={toggleMenu}><li className='text-[#000000] text-lg py-2'>Home</li></Link>
            <Link to="/Pricing" onClick={toggleMenu}><li className='text-[#000000] text-lg py-2'>Pricing</li></Link>
            <Link to="/About" onClick={toggleMenu}><li className='text-[#000000] text-lg py-2'>About</li></Link>
            <Link to="/Contact" onClick={toggleMenu}><li className='text-[#0033A1] text-lg py-2'>Contact</li></Link>
          </ul>
          <div className='mt-6 space-y-3'>
            <button onClick={() => navigate('/login')} className='w-full bg-[#B3FE4A] hover:bg-[#B3FE4A]/90 transition duration-200 px-4 py-2 text-base text-black rounded-3xl'>Find a Job</button>
            <button onClick={() => navigate('/login')} className='w-full bg-[#0033A1] hover:bg-[#0033A1]/90 transition duration-200 px-4 py-2 text-base text-white rounded-3xl'>Hire a Talent</button>
          </div>
        </div>
      </div>

      {/* Rest of the content */}
      <div className="bg-gradient-to-b from-[#0033A1]/5 to-white py-8 sm:py-12 px-4 sm:px-10">
        {/* Header section "Get in touch..." */}
        <div className="container mx-auto px-2 sm:px-4 text-center mb-8 sm:mb-12">
          <span className="bg-[#B3FE4A] text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">Contact</span>
          <h1 className="text-xl sm:text-3xl font-bold text-gray-700 mt-3 sm:mt-4">Get in touch with us today for <br /> expert <span className="text-blue-600">Assistance</span></h1>
        </div>

        {/* Section "Fill out this form..." */}
        <div className="container mx-auto px-2 sm:px-4 mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800">Fill out this form, Let's <br /> <span className="text-blue-600">get in touch</span></h2>
        </div>

        {/* Flex container for form and contact info */}
        <div className="container mx-auto px-2 sm:px-4 flex flex-col lg:flex-row gap-6 sm:gap-8">
          {/* Left section: Contact Form */}
          <div className="w-full lg:w-2/3 border-2 border-[#0033A1] bg-white py-6 sm:py-10 px-4 sm:px-12 rounded-3xl shadow-md">
            <form>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                <div className="form-group">
                  <label htmlFor="fullName" className="block text-gray-700 font-medium mb-2 text-sm sm:text-base">Full Name</label>
                  <input type="text" id="fullName" name="fullName" placeholder="Sagaly" className="w-full px-3 sm:px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm sm:text-base" />
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="block text-gray-700 font-medium mb-2 text-sm sm:text-base">Phone Number</label>
                  <input type="text" id="phone" name="phone" placeholder="+123 456 789 00" className="w-full px-3 sm:px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm sm:text-base" />
                </div>
              </div>

              <div className="form-group mb-4 sm:mb-6">
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2 text-sm sm:text-base">Email Address*</label>
                <input type="email" id="email" name="email" placeholder="test@gmail.com" required className="w-full px-3 sm:px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm sm:text-base" />
              </div>

              <div className="form-group mb-4 sm:mb-6">
                <label htmlFor="message" className="block text-gray-700 font-medium mb-2 text-sm sm:text-base">Your Message*</label>
                <textarea id="message" name="message" rows="4" placeholder="Explain it in details..." required className="w-full px-3 sm:px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm sm:text-base"></textarea>
              </div>

              <button type="submit" className="w-full bg-[#0033A1] text-white py-2 sm:py-3 rounded-lg font-semibold hover:bg-[#0033A1] focus:outline-none focus:ring-2 focus:ring-[#0033A1] focus:ring-opacity-50 text-sm sm:text-base">Submit</button>
            </form>
          </div>

          {/* Right section: Contact Info */}
          <div className="w-full lg:w-2/7 bg-[#0033A1] text-white p-6 sm:p-8 rounded-3xl shadow-md">
            <h3 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">Contact Info</h3>
            <p className="mb-4 sm:mb-6 text-sm sm:text-base">Explore our services today and see how we can help you succeed.</p>

            <div className="info-item flex items-start mb-4 sm:mb-6">
              <div className="icon mr-3 sm:mr-4 text-blue-300 text-xl sm:text-2xl"><FontAwesomeIcon icon={faEnvelope} /></div>
              <div className="details">
                <span className="block text-blue-300 text-sm sm:text-base">Email Address:</span>
                <p className="text-base sm:text-lg font-medium">Testing@Gmail.Com</p>
              </div>
            </div>

            <div className="info-item flex items-start mb-4 sm:mb-6">
              <div className="icon mr-3 sm:mr-4 text-blue-300 text-xl sm:text-2xl"><FontAwesomeIcon icon={faPhone} /></div>
              <div className="details">
                <span className="block text-blue-300 text-sm sm:text-base">Phone Number:</span>
                <p className="text-base sm:text-lg font-medium">+123-45 67 89</p>
              </div>
            </div>

            <div className="info-item flex items-start mb-4 sm:mb-6">
              <div className="icon mr-3 sm:mr-4 text-blue-300 text-xl sm:text-2xl"><FontAwesomeIcon icon={faLocationDot} /></div>
              <div className="details">
                <span className="block text-blue-300 text-sm sm:text-base">Location</span>
                <p className="text-base sm:text-lg font-medium">Mogadishu, Somalia</p>
              </div>
            </div>

            {/* Social Media Icons */}
            <div className="social-icons flex justify-center gap-4 sm:gap-6 mt-6 sm:mt-8">
              <a href="#" className="social-icon text-blue-300 text-xl sm:text-2xl cursor-pointer hover:text-blue-100"><FontAwesomeIcon icon={faXTwitter} /></a>
              <a href="#" className="social-icon text-blue-300 text-xl sm:text-2xl cursor-pointer hover:text-blue-100"><FontAwesomeIcon icon={faLinkedin} /></a>
              <a href="#" className="social-icon text-blue-300 text-xl sm:text-2xl cursor-pointer hover:text-blue-100"><FontAwesomeIcon icon={faFacebookF} /></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
}

export default Contact