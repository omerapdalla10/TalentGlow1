import React from 'react';
import { Link } from 'react-router-dom';

function ProfileTalent() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="flex items-center p-4 bg-white border-b border-gray-200">
        <Link to="#" className="text-gray-600 hover:text-gray-900">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </Link>
        <h1 className="text-xl font-semibold ml-4">Profile</h1>
      </div>

      {/* Profile Section */}
      <div className="relative bg-white shadow-md rounded-lg mx-4 mt-4">
        {/* Cover Photo */}
        <div className="h-40 bg-[#0033A1] rounded-t-lg flex items-center justify-center relative">
          
          <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-500">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14.25v4.5a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18V7.5a2.25 2.25 0 012.25-2.25H9" />
            </svg>
          </button>
        </div>

        {/* Profile Picture and Share */}
        <div className="flex justify-between items-end -mt-16 px-6 pb-4">
          <div className="relative w-32 h-32 rounded-full bg-gray-200 border-4 border-white flex items-center justify-center overflow-hidden">
            <img src="" alt="Profile" className="w-full h-full object-cover rounded-full" />
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-gray-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <button className="absolute bottom-1 right-1 bg-white p-1 rounded-full shadow">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-gray-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14.25v4.5a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18V7.5a2.25 2.25 0 012.25-2.25H9" />
              </svg>
            </button>
          </div>
           {/* Tabs */}
        <div className="flex  pr-60 text-sm border-gray-200 px-6 pt-4">
          <button className="pb-3 px-4 text-blue-600 border-b-2 border-blue-600 font-semibold">
            Portfolio
          </button>
          <button className="pb-3 px-4 text-gray-600 hover:text-gray-900 font-semibold">
            Skills & Education
          </button>
          <button className="pb-3 px-4 text-gray-600 hover:text-gray-900 font-semibold">
            Experience
          </button>
        </div>
          <button className="flex items-center text-blue-600 text-sm font-semibold hover:underline">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186A1.688 1.688 0 0112 12.75l-4.243 4.243a6 6 0 009.917-4.243M1.875 9.75a4.125 4.125 0 118.25 0v2.25m-4.5 1.5v2.25m-2.25-4.5v4.5m11.25-4.5v4.5m2.25-4.5v4.5M12 18.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z" />
            </svg>
            Share
          </button>
         
        </div>

        {/* Name and Title */}
        <div className="px-6">
          <h2 className="text-2xl font-bold text-gray-800">Saggal</h2>
          <p className="text-gray-500 text-sm">@saggal</p>
          <div className="flex items-center mt-2">
            <h3 className="text-lg font-semibold text-gray-700">UI/UX Specialist</h3>
            <button className="ml-2 bg-gray-100 p-1 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-gray-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14.25v4.5a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18V7.5a2.25 2.25 0 012.25-2.25H9" />
              </svg>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="flex px-6 mt-4 text-gray-600 text-sm">
          <p className="mr-4"><strong>0</strong> Following</p>
          <p><strong>0</strong> Followers</p>
        </div>

        {/* Location */}
        <div className="flex items-center px-6 mt-2 pb-6">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-500 mr-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
          <p className="text-gray-700">Add Your Location</p>
          <button className="ml-2 bg-gray-100 p-1 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-gray-500">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14.25v4.5a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18V7.5a2.25 2.25 0 012.25-2.25H9" />
            </svg>
          </button>
        </div>

        
    
        {/* Tab Content (Placeholder for Portfolio) */}
        <div className="p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Portfolio</h3>
          {/* Add your portfolio content here */}
          <p className="text-gray-600">No portfolio items added yet.</p>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="text-right text-sm text-red-600 mt-8 mr-4 pb-4">
        Home / Logistik-Leistungen / Beratung
      </div>
    </div>
  );
}

export default ProfileTalent;