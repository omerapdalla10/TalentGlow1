import React from "react";

const Skills = () => {
  const ProfileSection = ({ title, emptyMessage }) => (
    <div className="pt-4 border-t border-gray-200">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        <button className="text-gray-500 hover:text-gray-700 w-7 h-7 flex items-center justify-center rounded-full absolute right-10 border border-gray-300">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-4 h-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4.5v15m7.5-7.5h-15"
            />
          </svg>
        </button>
      </div>
      <p className="text-gray-500 text-sm">{emptyMessage}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <header className="bg-white p-4 shadow-sm flex items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-6 h-6 text-gray-700 mr-2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 19.5 8.25 12l7.5-7.5"
          />
        </svg>
        <h1 className="text-xl font-semibold text-gray-800">Profile</h1>
      </header>

      <main className="p-4">
        <div className="bg-white h-screen rounded-lg shadow-md overflow-hidden">
          {/* Cover Photo Section */}
          <div className="relative h-40 bg-gray-200 flex items-center justify-center">
            {/* Placeholder for cover photo */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-12 h-12 text-gray-400"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-5.625-1.5H9.75a2.25 2.25 0 0 1-2.25-2.25V7.5m2.25 10.5h7.5m-9-1.5a2.25 2.25 0 0 0-2.25 2.25V21a2.25 2.25 0 0 0 2.25 2.25h12.5a2.25 2.25 0 0 0 2.25-2.25v-3.75a2.25 2.25 0 0 0-2.25-2.25h-12.5Z"
              />
            </svg>
            <button className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-5 h-5 text-gray-600"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
                />
              </svg>
            </button>
          </div>

          {/* Profile Photo and Info */}
          <div className="relative p-4 pt-0 -mt-16 flex items-end">
            <div className="w-24 h-24 rounded-full bg-gray-300 border-4 border-white flex items-center justify-center shadow-md">
              {/* Placeholder for profile photo */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-10 h-10 text-gray-500"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                />
              </svg>
            </div>
            <button className="absolute bottom-2 left-20 bg-white rounded-full p-1 shadow-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-4 h-4 text-gray-600"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
                />
              </svg>
            </button>

            <div className="ml-4 flex-grow">
              <div className="flex justify-between items-center w-full">
                <div>
                  <p className="text-lg font-semibold text-gray-800">Saggaly</p>
                  <p className="text-sm text-gray-500">@saggaly</p>
                </div>
                <button className="flex items-center text-blue-600 hover:text-blue-700 text-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-4 h-4 mr-1"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186A1.688 1.688 0 0 1 12 10.5c4.757 0 7.693 2.542 7.896 4.387 0 .516-.11.921-.307 1.258h.002M7.217 10.907c.18.056.355.127.527.21M12 10.5c1.863 0 3.55.77 4.757 2.043M12 10.5a7.5 7.5 0 0 1 7.5 7.5h.75m-7.5-3.75h.008v.008H12v-.008Zm0 3.75h.008v.008H12v-.008Zm-3.75 3.75h.008v.008H8.25v-.008ZM12 2.25V4.5m9.75 9.75H21V12h-.75M4.5 12.75H3V12h.75m11.25 9.75V21h-1.5v-.75m-6 0V21h-1.5v-.75M3.75 6.75h.008v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM19.875 6.75h.008v.008h-.008V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-6.75 1.5h.008v.008H13.5V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-3.75 0h.008v.008H9.75V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                    />
                  </svg>
                  Share
                </button>
              </div>
            </div>
          </div>

          {/* Navigation/Tabs */}
          <nav className="border-b border-gray-200">
            <ul className="flex text-sm font-medium text-gray-500">
              <li className="px-4 py-3 border-b-2 border-transparent hover:border-blue-500 hover:text-blue-600 cursor-pointer">
                Portfolio
              </li>
              <li className="px-4 py-3 border-b-2 border-blue-500 text-blue-600 cursor-pointer">
                Skills & Education
              </li>
              <li className="px-4 py-3 border-b-2 border-transparent hover:border-blue-500 hover:text-blue-600 cursor-pointer">
                Experience
              </li>
            </ul>
          </nav>

          {/* Profile Details Sections */}
          <div className="flex px-5">
          <div className=" flex  p-4 space-y-6">
            {/* UI/UX Specialist */}
            <div className=" items-center">
                <div className="flex gap-20 mb-10">
                <p className="text-gray-800 font-semibold">UI/UX Specialist</p>
              <button className="text-gray-500 hover:text-gray-700">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
                  />
                </svg>
              </button>
                </div>

               {/* Followers */}
            <div className="flex space-x-4 mb-10 text-gray-600 text-sm">
              <p>
                <span className="font-semibold text-gray-800">0</span> Following
              </p>
              <p>
                <span className="font-semibold text-gray-800">0</span> Followers
              </p>
            </div>

              <div className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5 mr-2 "
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                  />
                </svg>
                <span>Add Your Location</span>
              </div>
            </div>

           
            {/* Add Your Location */}
            <div className="">
              
              <button className="text-gray-500 hover:text-gray-700">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5 mt-30 -ml-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
                  />
                </svg>
              </button>
            </div>


          </div>
          <div className="ml-40 ">
            <ProfileSection
              title="Educations"
              emptyMessage="No education added yet."
            />
            <ProfileSection
              title="Skills"
              emptyMessage="No skills added yet."
            />
            <ProfileSection
              title="Certifications"
              emptyMessage="No certifications added yet."
            />
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
};

export default Skills;
