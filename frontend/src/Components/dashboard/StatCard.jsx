import React from 'react';

/**
 * StatCard Component
 * Displays a key statistic with an icon, title, value, and trend.
 * Used on the main dashboard to provide a quick overview of important metrics.
 * @param {object} props - Component props.
 * @param {string} props.title - The title of the stat card (e.g., "Jobs Posted").
 * @param {string|number} props.value - The main value to display.
 * @param {string} props.iconSvg - The SVG path data for the icon.
 * @param {string} props.trend - A string describing the trend (e.g., "▲ 10% from last month").
 */
const StatCard = ({ title, value, iconSvg, trend }) => {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-2xl flex items-center justify-between transition-transform transform hover:scale-105 hover:shadow-3xl border-l-8 border-blue-500">
      <div className="flex items-center space-x-6">
        <div className="bg-blue-100 p-5 rounded-2xl text-blue-600">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconSvg} />
          </svg>
        </div>
        <div>
          <p className="text-gray-500 font-semibold text-lg">{title}</p>
          <p className="text-5xl font-extrabold text-gray-800">{value}</p>
        </div>
      </div>
      <p className="text-green-500 font-semibold text-lg bg-green-50 px-3 py-1 rounded-full">{trend}</p>
    </div>
  );
};

export default StatCard; 