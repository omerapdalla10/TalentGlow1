import React from 'react';
import { useNavigate } from 'react-router-dom';
import QuickActionButton from '../Components/dashboard/QuickActionButton';
import ActivityFeedItem from '../Components/dashboard/ActivityFeedItem';
import StatCard from '../Components/dashboard/StatCard';

// Removed 'react-icons/fa' import to resolve compilation error.
// Using inline SVG or simplified elements for icons instead.

/**
 * App Component (Main Dashboard)
 * This is the main component that orchestrates the entire employer dashboard.
 * It integrates StatCards, QuickActionButtons, and the ActivityFeed.
 * It uses dummy data for demonstration purposes.
 * Tailwind CSS is extensively used for responsive and modern styling.
 */
function DashboardEmp() {
  const navigate = useNavigate();

  // Dummy Data for demonstration
  const jobsPosted = 25;
  const hiresMade = 7;
  const activity = [
    { id: 1, description: "New candidate applied to 'Senior Frontend Dev'", time: "2 hours ago", link: "#", iconSvg: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2m8-10a4 4 0 100-8 4 4 0 000 8z" }, // User Plus (simplified)
    { id: 2, description: "Job 'Marketing Manager' posted successfully", time: "Yesterday", link: "#", iconSvg: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" }, // Check Circle (simplified)
    { id: 3, description: "Interview scheduled for Jane Doe (Product Designer)", time: "3 days ago", link: "#", iconSvg: "M8 7V3m8 4V3m-9 8h8M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" }, // Calendar (simplified)
    { id: 4, description: "Candidate 'John Smith' accepted offer for 'Data Analyst'", time: "1 week ago", link: "#", iconSvg: "M18 13l-4-4m0 0l-4 4m4-4V3m6 10h-2a2 2 0 01-2-2V9a2 2 0 012-2h2m-6 6a2 2 0 01-2-2V9a2 2 0 012-2h2" }, // Handshake (simplified)
    { id: 5, description: "Job 'Junior UX Designer' received 3 new applications", time: "2 weeks ago", link: "#", iconSvg: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2m8-10a4 4 0 100-8 4 4 0 000 8z" },
  ];

  // SVG path data for icons (simplified versions of common icons)
  const icons = {
    briefcase: "M16 11V7a4 4 0 00-8 0v4M5 9h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2v-8a2 2 0 012-2z", // Briefcase
    handshake: "M18 13l-4-4m0 0l-4 4m4-4V3m6 10h-2a2 2 0 01-2-2V9a2 2 0 012-2h2m-6 6a2 2 0 01-2-2V9a2 2 0 012-2h2", // Handshake (simplified)
    plus: "M12 4v16m8-8H4", // Plus
    search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z", // Search
  };

  // Event handlers for quick action buttons
  const handlePostJob = () => {
    navigate('/Postjob');
  };

  const handleViewMatches = () => {
    navigate('/MatchTalent');
  };

  const handleViewAllActivity = () => {
    console.log("Navigating to All Activity page...");
    // In a real app, replace this with a custom modal or React Router navigation
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 font-inter antialiased text-gray-900">
      {/* Dashboard container with responsive padding and max-width */}
      <div className="container mx-auto px-4 py-10 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header Section */}
        <header className="flex flex-col sm:flex-row justify-between items-center bg-white p-6 sm:p-8 rounded-3xl shadow-2xl mb-12 border border-gray-100">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-800 mb-4 sm:mb-0 leading-tight">
            Employer Dashboard
          </h1>
          <div className="flex items-center space-x-6">
            {/* Example User Avatar/Menu */}
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-blue-800 font-bold text-xl border-2 border-blue-300 shadow-md">
              JD
            </div>
            <button className="text-gray-700 hover:text-blue-700 text-lg font-semibold transition-colors duration-200 flex items-center group">
              <svg className="w-6 h-6 mr-2 text-gray-500 group-hover:text-blue-600 transition-colors duration-200" fill="currentColor" viewBox="0 0 24 24">
                <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 002.572-1.065zM12 15a3 3 0 100-6 3 3 0 000 6z" />
              </svg>
              Settings
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main>
          {/* Stats Cards Section */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <StatCard
              title="Jobs Posted"
              value={jobsPosted}
              iconSvg={icons.briefcase}
              trend="▲ 10% from last month"
            />
            <StatCard
              title="Hires Made"
              value={hiresMade}
              iconSvg={icons.handshake}
              trend="▲ 20% from last month"
            />
          </section>

          {/* Quick Action Buttons Section */}
          <section className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <QuickActionButton
              label="Post New Job"
              onClick={handlePostJob}
              primary={true}
              iconSvg={icons.plus}
            />
            <QuickActionButton
              label="View Matches"
              onClick={handleViewMatches}
              iconSvg={icons.search}
            />
          </section>

          {/* Activity Feed Section */}
          <section className="bg-white p-6 sm:p-10 rounded-3xl shadow-2xl border border-gray-100">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 border-b-2 border-blue-100 pb-4">Recent Activity</h2>
            <div>
              {activity.map((item) => (
                <ActivityFeedItem
                  key={item.id}
                  description={item.description}
                  time={item.time}
                  link={item.link}
                  iconSvg={item.iconSvg}
                />
              ))}
            </div>
            <div className="mt-10 text-center">
              <button
                onClick={handleViewAllActivity}
                className="text-blue-700 hover:text-blue-900 font-bold text-xl hover:underline transition-colors duration-200 bg-blue-50 px-6 py-3 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-1"
              >
                View All Activity
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default DashboardEmp;
