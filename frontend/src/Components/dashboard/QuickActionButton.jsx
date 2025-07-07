import React from 'react';

/**
 * QuickActionButton Component
 * A customizable button for quick actions, with primary/secondary styling.
 * Uses Tailwind CSS for styling.
 * @param {object} props - Component props.
 * @param {string} props.label - The text label for the button.
 * @param {function} props.onClick - The click event handler function.
 * @param {boolean} [props.primary=false] - If true, applies primary button styling.
 * @param {string} [props.iconSvg] - Optional SVG path data for an icon to display next to the label.
 */
const QuickActionButton = ({ label, onClick, primary = false, iconSvg }) => {
  const buttonClasses = primary
    ? "bg-gradient-to-br from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white shadow-2xl focus:ring-blue-500"
    : "bg-gray-100 hover:bg-gray-200 text-gray-800 shadow-lg focus:ring-gray-400 border border-gray-200";

  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center px-10 py-5 rounded-full text-xl font-extrabold transition-all duration-300 ease-in-out transform hover:-translate-y-2 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-offset-2 ${buttonClasses}`}
    >
      {iconSvg && (
        <svg className="w-7 h-7 mr-4" fill="currentColor" viewBox="0 0 24 24">
          <path d={iconSvg} />
        </svg>
      )}
      {label}
    </button>
  );
};

export default QuickActionButton; 