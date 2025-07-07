import React from "react";
import { useNavigate } from "react-router-dom";
const Hire = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 mt-8">Join Onu <span className="text-black">Migration</span></h1>
      <p className="text-center text-gray-600 max-w-xl mb-10">
        Select your role to get started. Are you looking to hire top talent or find your next exciting career opportunity?
      </p>
      <div className="flex flex-col md:flex-row gap-8 mb-6">
        {/* I'm Hiring Card */}
        <div className="bg-[#0033A1] text-white rounded-xl shadow-lg flex flex-col items-center px-3 p-8 w-[410px]">
          <div className="bg-white rounded-full p-5 mb-4">
            <img className="w-10 h-10" src="Group.png" alt="" />
          </div>
          <h2 className="text-2xl font-bold mb-2">I'm Hiring</h2>
          <p className="mb-6 text-base text-gray-200 text-center">Find skilled professionals to grow your team. Post jobs, browse talent, and make your next great hire.</p>
          <button onClick={() => navigate('/Employer')} className="bg-[#B3FE4A] text-[#0033A1] font-semibold rounded-md mt-3 px-6 py-3 w-full hover:bg-[#B3FE4A]/90 transition">Become an Employer &rarr;</button>
        </div>
        {/* I Want Work Card */}
        <div className="bg-white border-2 border-gray-200 rounded-xl  flex flex-col items-center px-3 p-8 w-[410px]">
          <div className="bg-[#fff] rounded-full p-5 mb-4">
           <img className="w-10 h-10" src="Group.png" alt="" />
          </div>
          <h2 className="text-2xl font-bold mb-2 text-[#0033A1]">I Want Work</h2>
          <p className="mb-6 text-base text-gray-600 text-center">Discover job opportunities that match your skills and ambition. Create your profile and get noticed.</p>
          <button onClick={() => navigate('/Singup')} className="bg-[#0033A1] mt-3 text-white font-semibold rounded-md px-6 py-3 w-full hover:bg-[#0033A1]/90 transition">Join as Talent &rarr;</button>
        </div>
      </div>
      <div className="text-center text-xs text-gray-500 mt-2">
        Already have an account? <a onClick={() => navigate('/Singup')} href="/Singup" className="text-[#0033A1] font-semibold hover:underline">Login</a>
      </div>
    </div>
  );
};

export default Hire;
