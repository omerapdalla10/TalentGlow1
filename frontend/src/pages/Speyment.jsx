import React from 'react'
import { Link } from 'react-router-dom'
import imgLogo from '../assets/Logo.png'

function Speyment() {
  return <>
    <div className='flex justify-around pt-5     items-center'>
    <div> 
       <Link to="/Home"><img   className='w-[100px]' src={imgLogo} alt="OIM ONU Migration Logo" /></Link> 
    </div>
    <div >
        <ul className='flex text-lg   gap-7 mt-3 text-gray-700'>
           <Link to="/Home"><li className=''>Home</li></Link>
            <Link to="/Pricing"><li className=''>Pricing</li></Link>
            <Link to="/Contact"><li className=''>Contact</li></Link>
        </ul>
    </div>
    <div>
        <button onClick={() => navigate('/login')} className='bg-[#0033A1] hover:bg-[#0033A1]/90 transition duration-200 px-5 py-1 text-base  text-white rounded-full '>Get Started</button>
    </div>
</div>
    <div className="min-h-screen   bg-white flex flex-col items-center py-10 px-2">
      {/* Header */}
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-3 mt-6">Unlock Your Career Potential</h1>
      <p className="text-center text-gray-600 max-w-xl mb-10">
        Choose a plan to access exclusive features and boost your job search on Onu Migration.
      </p>
      {/* Plans */}
      <div className="flex flex-col md:flex-row gap-8 mb-16 justify-center items-center w-full">
        {/* Basic Talent Card */}
        <div className="bg-white border-2 border-blue-200 rounded-xl shadow flex flex-col items-start p-8 w-80 relative">
          <h2 className="text-lg font-semibold text-gray-900 mb-1">Basic Talent</h2>
          <p className="text-xs text-gray-500 mb-4">Ideal for individuals who need quick access to basic features.</p>
          <div className="flex items-end mb-4">
            <span className="text-4xl font-bold text-gray-900">$0</span>
            <span className="text-gray-500 ml-1 mb-1">/Month</span>
          </div>
          <ul className="mb-6 space-y-2 w-full">
            <li className="flex items-center text-sm text-gray-900"><span className="text-green-500 mr-2">✔</span>Profile Listing</li>
            <li className="flex items-center text-sm text-gray-900"><span className="text-green-500 mr-2">✔</span>Apply to 5 Jobs/Month</li>
            <li className="flex items-center text-sm text-gray-900"><span className="text-green-500 mr-2">✔</span>Basic Support</li>
            <li className="flex items-center text-sm text-gray-400"><span className="text-gray-400 mr-2">✖</span>AI Resume Helper</li>
            <li className="flex items-center text-sm text-gray-400"><span className="text-gray-400 mr-2">✖</span>Priority Applications</li>
          </ul>
          <button className="w-full border border-blue-700 text-blue-700 font-semibold rounded-md py-2 hover:bg-blue-50 transition flex items-center justify-center gap-2">Choose Basic <span className="text-base"><img src="Choose.png" alt="" /></span></button>
        </div>
        {/* Pro Talent Card */}
        <div className="bg-blue-900 text-white border-2 border-blue-900 rounded-xl shadow flex flex-col items-start p-8 w-80 relative">
          <span className="absolute top-4 right-4 bg-yellow-300 text-yellow-900 text-xs font-semibold px-3 py-1 rounded-full">★ Popular</span>
          <h2 className="text-lg font-semibold mb-1">Pro Talent</h2>
          <p className="text-xs text-blue-100 mb-4">Ideal for individuals who need advanced features and tools for client work.</p>
          <div className="flex items-end mb-4">
            <span className="text-4xl font-bold">$59</span>
            <span className="text-blue-100 ml-1 mb-1">/Month</span>
          </div>
          <ul className="mb-6 space-y-2 w-full">
            <li className="flex items-center text-sm"><span className="text-lime-300 mr-2">✔</span>Featured Profile Listing</li>
            <li className="flex items-center text-sm"><span className="text-lime-300 mr-2">✔</span>Apply to Unlimited Jobs</li>
            <li className="flex items-center text-sm"><span className="text-lime-300 mr-2">✔</span>Priority Support</li>
            <li className="flex items-center text-sm"><span className="text-lime-300 mr-2">✔</span>AI Resume Helper</li>
            <li className="flex items-center text-sm"><span className="text-lime-300 mr-2">✔</span>Priority Applications</li>
          </ul>
          <Link to="/Talentpro"><button className="w-65 bg-lime-300 text-blue-900 font-semibold rounded-md py-2 hover:bg-lime-200 transition flex items-center justify-center gap-2">Choose Pro <span className="text-base"><img src="Choose.png" alt="" /></span></button> </Link>
        </div>
      </div>
      {/* Secure Payments Section */}
      <div className="flex flex-col items-center mt-8">
        <div className="mb-2">
          <img src="SVG (1).png" alt="" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Secure Payments</h3>
        <p className="text-center text-gray-500 max-w-lg mb-1 text-sm">Your payment information is processed securely. We partner with Stripe for reliable and safe transactions. For development purposes, clicking "Go Pro" will simulate a successful subscription.</p>
        <p className="text-center text-gray-500 text-xs">Need help? <a href="#" className="text-blue-700 font-semibold hover:underline">Contact Support</a></p>
      </div>
    </div>
    </>
}

export default Speyment