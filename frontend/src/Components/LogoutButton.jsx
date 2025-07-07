import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';

const LogoutButton = ({ className = "", children = "Logout" }) => {
  const { logout } = useContext(UserContext);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
    }
  };

  return (
    <button
      onClick={handleLogout}
      className={`px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 ${className}`}
    >
      {children}
    </button>
  );
};

export default LogoutButton; 