import React from 'react';
import { Share2, Edit, Plus, LogOut, User, FileText, Trash2, MapPin, Briefcase } from 'lucide-react';
import myPic from '../assets/Mypic.png';
import portfolio1 from '../assets/Hormuud.png';
import portfolio2 from '../assets/BBbank.png';
import portfolio3 from '../assets/Hormuud.png';
import portfolio4 from '../assets/IBS.png';


const ProfileFortakent = () => {
  const skills = [
    'Design Thinking', 'UX & UI Design', 'Wireframe & Prototyping Software', 
    'UI Animation', 'High Fidelity Design', 'Responsive Design', 'Framer',          
    'HTML & CSS', 'Design Mockup', 'Canvas', 'Figma', 'App Design', 'Web Design'
  ];

  const portfolioItems = [
    { img: portfolio1, title: 'FLIGHT BOOKING PLATFORM MOBILE APP' },
    { img: portfolio2, title: 'MAI EVENTS PLATFORM' },
    { img: portfolio3, title: 'MAI EVENTS PLATFORM' },
    { img: portfolio4, title: 'FLIGHT BOOKING PLATFORM MOBILE APP' },
  ];

  return (
    <div className="bg-[#F7F7F7] min-h-screen p-4 sm:p-8">
      <div className="max-w-screen-xl mx-auto">
        <header className="flex flex-wrap justify-between items-center mb-8">
          <div className="flex items-center space-x-4 mb-4 sm:mb-0">
            <div className="relative">
              <img src={myPic} alt="Sagal A." className="w-20 h-20 rounded-full object-cover" />
              <span className="absolute top-0 right-0 block h-4 w-4 rounded-full bg-green-500 border-2 border-white"></span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Sagal A.</h1>
              <div className="flex items-center text-gray-500">
                <MapPin size={16} className="mr-1" />
                <span>Mogadishu, Somalia</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="bg-[#94F861] text-black px-6 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-colors">
              See Public View
            </button>
            <button className="bg-white border border-gray-300 px-4 py-2 rounded-lg flex items-center space-x-2 text-gray-700 hover:bg-gray-50 transition-colors">
              <Share2 size={20} />
              <span>Share</span>
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <div className="bg-[#00234D] text-white p-5 rounded-2xl flex flex-col space-y-2">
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

          <main className="lg:col-span-3 space-y-8">
            <Section title="UI/UX Specialist" editable>
              <p className="text-gray-600 mt-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus vel elit tortor. Mauris ac dolor at ante egestas tincidunt. Phasellus sodales lacinia velit eget lacinia. In vel rhoncus ex. Sed lorem tortor, dignissim nec tincidunt finibus, porttitor vel libero. Integer tincidunt risus nibh, quis ornare ex fringilla vel. Praesent vulputate nulla vitae viverra pretium. Fusce quis tincidunt sem. Aliquam eu ex vel massa maximus condimentum rutrum. Fusce malesuada dolor vel, ac imperdiet arcu.
              </p>
            </Section>

            <Section title="Portfolio" addable>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-4">
                {portfolioItems.map((item, index) => (
                  <div key={index} className="space-y-2 group">
                    <div className="overflow-hidden rounded-lg">
                      <img src={item.img} alt={item.title} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"/>
                    </div>
                    <p className="text-sm font-semibold text-gray-700">{item.title}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Work history" addable>
              <div className="text-center text-gray-500 py-8">
                <Briefcase size={40} className="mx-auto mb-2"/>
                <p>No items</p>
              </div>
            </Section>

            <Section title="Skills" addable>
              <div className="flex flex-wrap gap-3 mt-4">
                {skills.map((skill, index) => (
                  <span key={index} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors">
                    {skill}
                  </span>
                ))}
              </div>
            </Section>

            <Section title="Certifications" addable>
              <div className="mt-4 border border-gray-200 rounded-xl p-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-4">
                    <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0"></div>
                    <div>
                        <h3 className="font-bold text-gray-800">UI/UX Designer Participations Workshop</h3>
                        <p className="text-sm text-gray-600">Provider: bile initiative</p>
                        <p className="text-sm text-gray-500">Issued: October 2024</p>
                    </div>
                </div>
                <button className="text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 size={20} />
                </button>
              </div>
            </Section>
          </main>
        </div>
      </div>
    </div>
  );
};

const Section = ({ title, editable, addable, children }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm">
    <div className="flex justify-between items-center">
      <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
      <div className="flex space-x-2">
        {editable && (
          <>
            <button className="text-gray-400 hover:text-blue-600 p-2 rounded-full bg-gray-100 transition-colors">
                <Edit size={16} />
            </button>
            <button className="text-gray-400 hover:text-blue-600 p-2 rounded-full bg-gray-100 transition-colors">
                <Edit size={16} />
            </button>
          </>
        )}
        {addable && (
          <button className="text-gray-400 hover:text-blue-600 p-2 rounded-full bg-gray-100 transition-colors">
            <Plus size={20} />
          </button>
        )}
      </div>
    </div>
    {children}
  </div>
);


export default ProfileFortakent;