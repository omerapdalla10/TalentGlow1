import React from 'react';

/**
 * ActivityFeedItem Component
 * Displays a single item in the activity feed, including description, time, and optional link.
 * Uses Tailwind CSS for styling.
 * @param {object} props - Component props.
 * @param {string} props.description - The description of the activity.
 * @param {string} props.time - The timestamp or relative time of the activity.
 * @param {string} [props.link] - Optional URL for details, if applicable.
 * @param {string} [props.iconSvg] - Optional SVG path data for an icon to represent the activity type.
 */
const ActivityFeedItem = ({ description, time, link, iconSvg }) => {
  return (
    <div className="flex items-start py-5 border-b border-gray-100 last:border-b-0 group">
      {iconSvg && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center mr-5 shadow-sm group-hover:bg-indigo-100 transition-colors duration-200">
          <svg className="w-5 h-5 text-indigo-600" fill="currentColor" viewBox="0 0 24 24">
            <path d={iconSvg} />
          </svg>
        </div>
      )}
      <div className="flex-grow">
        <p className="text-gray-800 text-lg leading-relaxed font-medium">{description}</p>
        <p className="text-sm text-gray-500 mt-1 font-normal">{time}</p>
        {link && (
          <a
            href={link}
            className="text-blue-600 hover:text-blue-800 hover:underline text-sm mt-2 inline-block transition-colors duration-200"
          >
            View Details
          </a>
        )}
      </div>
    </div>
  );
};

export default ActivityFeedItem; 