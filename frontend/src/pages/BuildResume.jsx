import React from 'react';
import { Search, Bell, User, FileText, LogOut } from 'lucide-react';
import myPic from '../assets/Mypic.png';

const InputField = ({ label, placeholder, type = 'text' }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <input
      type={type}
      placeholder={placeholder}
      className="w-full bg-gray-100 border-transparent rounded-lg p-3 text-sm focus:ring-blue-500 focus:border-blue-500"
    />
  </div>
);

const SelectField = ({ label, options }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <select className="w-full bg-gray-100 border-transparent rounded-lg p-3 text-sm appearance-none focus:ring-blue-500 focus:border-blue-500">
      {options.map(option => <option key={option}>{option}</option>)}
    </select>
  </div>
);


const BuildResume = () => {
  return (
    <div className="flex min-h-screen bg-[#F7F8FC]">
      {/* Sidebar */}
      <aside className="w-64 p-4">
        <div className="bg-[#0A2540] text-white p-5 rounded-2xl flex flex-col space-y-2 h-full">
          <a href="/profile-fortalent" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-800/60 font-semibold">
              <User size={20} />
              <span>My Profile</span>
          </a>
          <a href="/build-resume" className="flex items-center space-x-3 bg-[#94F861] text-black p-3 rounded-lg font-bold">
              <FileText size={20} />
              <span>Build Your Resume</span>
          </a>
          <a href="#" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-800/60 font-semibold">
              <LogOut size={20} />
              <span>Logout</span>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Welcome, Amanda</h1>
            <p className="text-gray-500">Tue, 07 June 2022</p>
          </div>
          <div className="flex items-center space-x-6">
            <div className="relative w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input type="text" placeholder="Search" className="w-full bg-white rounded-lg py-3 pl-12 pr-4"/>
            </div>
            <Bell size={24} className="text-gray-500" />
            <img src={myPic} alt="Amanda" className="w-12 h-12 rounded-full object-cover" />
          </div>
        </header>

        <form className="bg-white p-8 rounded-2xl shadow-sm">
          <div className="mb-8">
            <h2 className="text-xl font-bold text-[#3565F3] mb-6">Education & Skills*</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              <InputField label="EDUCATION" placeholder="e.g Giang" />
              <InputField label="SKILLS" placeholder="e.g UI/UX DESIGNER, SOFTWARE ENGNERE" />
              <InputField label="CERTIFICATES" placeholder="Your Career Headline" />
              <SelectField label="EMPLOYMENT TYPE" options={["Full Time", "Part Time", "Contract"]} />
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#3565F3] mb-6">Job Experience (Optional)*</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              <InputField label="JOB TITLE" placeholder="e.g Giang" />
              <InputField label="COMPANY NAME" placeholder="e.g Giang" />
              <InputField label="LOCATION" placeholder="Your Career Headline" />
              <SelectField label="EMPLOYMENT TYPE" options={["Female", "Male"]} />
              <SelectField label="START DATE" options={["Your Start Date"]} />
              <SelectField label="END DATE" options={["Your City / Town"]} />
            </div>
          </div>
          
          <div className="flex justify-end mt-8">
            <button type="submit" className="bg-[#0A2540] text-white font-bold py-3 px-12 rounded-lg hover:bg-opacity-90 transition-colors">
              Save
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default BuildResume; 