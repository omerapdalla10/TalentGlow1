import React, { useState, useContext, useEffect } from "react";

import imgLogo from "../assets/Logo.png";

import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";

function Header() {
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const { user, logout } = useContext(UserContext);
  const [userData, setUserData] = useState(null);

  // Fetch user data when component mounts
  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem('jwtToken');
      if (token) {
        try {
          const response = await fetch('http://localhost:3000/api/v1/users/me', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (response.ok) {
            const data = await response.json();
            setUserData(data.data.currentUser);
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      }
    };

    fetchUserData();
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    setIsMenuOpen(false);
    navigate('/Home');
  };

  const getUserInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getUserDisplayName = () => {
    if (userData?.fullName) return userData.fullName;
    if (user?.name) return user.name;
    return 'User';
  };

  const getUserEmail = () => {
    if (userData?.email) return userData.email;
    if (user?.email) return user.email;
    return '';
  };

  const getUserRole = () => {
    if (userData?.role) return userData.role;
    if (user?.role) return user.role;
    return '';
  };

  const isLoggedIn = user || userData;

  return (
    <header className="relative">
      {/* Newsletter Section */}

      {/* Main Header */}

      <div className="flex justify-between items-center mt-5 pb-3 px-4 md:px-8 lg:px-16">
        <div>
          <Link to="/Home">
            <img
              className="w-[100px]"
              src={imgLogo}
              alt="OIM ONU Migration Logo"
            />
          </Link>
        </div>

        {/* Hamburger Menu Button - Mobile Only */}

        <button className="md:hidden text-gray-700" onClick={toggleMenu}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-14 w-14 mr-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* Desktop Navigation */}

        <div className="hidden md:block">
          <ul className="flex text-xl gap-7 mt-3 text-gray-700">
            <Link to="/Home">
              <li className="hover:text-[#0033A1] transition-colors">Home</li>
            </Link>
            <Link to="/Pricing">
              <li className="hover:text-[#0033A1] transition-colors">
                Pricing
              </li>
            </Link>
            <Link to="/About">
              <li className="hover:text-[#0033A1] transition-colors">About</li>
            </Link>
            <Link to="/Contact">
              <li className="hover:text-[#0033A1] transition-colors">
                Contact
              </li>
            </Link>
          </ul>
        </div>

        {/* Desktop User Profile or Login/Register Buttons */}

        <div className="hidden md:flex items-center">
          {isLoggedIn ? (
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center space-x-3 focus:outline-none hover:bg-gray-50 rounded-lg p-2 transition-colors"
              >
                <div className="w-10 h-10 rounded-full border-2 border-orange-400 flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold">
                  <span className="text-sm">
                    {getUserInitials(getUserDisplayName())}
                  </span>
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-800 text-sm">
                    {getUserDisplayName()}
                  </div>
                  <div className="text-xs text-gray-500 capitalize">
                    {getUserRole()}
                  </div>
                </div>
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-lg z-50 border border-gray-200">
                  <div className="p-4 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-full border-2 border-orange-400 flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold">
                        <span className="text-lg">
                          {getUserInitials(getUserDisplayName())}
                        </span>
                      </div>
                      <div>
                        <div className="font-bold text-gray-800">{getUserDisplayName()}</div>
                        <div className="text-sm text-gray-500">{getUserEmail()}</div>
                        <div className="text-xs mt-1 text-blue-600 font-semibold uppercase">
                          {getUserRole() === "employer" ? "Employer" : getUserRole() === "talent" ? "Talent" : getUserRole()}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <ul className="py-2">
                    {getUserRole() === 'employer' ? (
                      <li>
                        <Link 
                          to="/EmplyeProfile" 
                          className="flex items-center px-4 py-3 hover:bg-gray-50 transition-colors"
                          onClick={() => setShowDropdown(false)}
                        >
                          <span className="mr-3">🏢</span>
                          <div>
                            <div className="font-medium text-gray-800">Employer Dashboard</div>
                            <div className="text-xs text-gray-500">Manage jobs and profile</div>
                          </div>
                        </Link>
                      </li>
                    ) : getUserRole() === 'talent' ? (
                      <li>
                        <Link 
                          to="/Talentpro" 
                          className="flex items-center px-4 py-3 hover:bg-gray-50 transition-colors"
                          onClick={() => setShowDropdown(false)}
                        >
                          <span className="mr-3">👨‍💻</span>
                          <div>
                            <div className="font-medium text-gray-800">Talent Profile</div>
                            <div className="text-xs text-gray-500">View your profile</div>
                          </div>
                        </Link>
                      </li>
                    ) : null}
                    
                    <li>
                      <Link 
                        to="/profile" 
                        className="flex items-center px-4 py-3 hover:bg-gray-50 transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        <span className="mr-3">⚙️</span>
                        <div>
                          <div className="font-medium text-gray-800">Settings</div>
                          <div className="text-xs text-gray-500">Account preferences</div>
                        </div>
                      </Link>
                    </li>
                    
                    <li className="border-t border-gray-100 mt-2 pt-2">
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-3 hover:bg-red-50 transition-colors text-left"
                      >
                        <span className="mr-3">🚪</span>
                        <div>
                          <div className="font-medium text-red-600">Log out</div>
                          <div className="text-xs text-gray-500">Sign out of your account</div>
                        </div>
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <>
              <button
                onClick={() => navigate("/login")}
                className="bg-[#0033A1] hover:bg-[#0033A1]/90 transition duration-200 px-4 py-2 text-base text-white rounded-lg"
              >
                Login
              </button>

              <button
                onClick={() => navigate("/Hire")}
                className="bg-[#B3FE4A] hover:bg-[#B3FE4A]/90 transition duration-200 px-4 py-2 text-base ml-3 text-black rounded-lg"
              >
                Register
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile Navigation Menu */}

      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg z-50 border-t border-gray-200">
          <ul className="flex flex-col items-center py-4 space-y-4">
            <Link to="/Home" onClick={toggleMenu}>
              <li className="text-gray-700 hover:text-[#0033A1] transition-colors">
                Home
              </li>
            </Link>

            <Link to="/Pricing" onClick={toggleMenu}>
              <li className="text-gray-700 hover:text-[#0033A1] transition-colors">
                Pricing
              </li>
            </Link>

            <Link to="/About" onClick={toggleMenu}>
              <li className="text-gray-700 hover:text-[#0033A1] transition-colors">
                About
              </li>
            </Link>

            <Link to="/Contact" onClick={toggleMenu}>
              <li className="text-gray-700 hover:text-[#0033A1] transition-colors">
                Contact
              </li>
            </Link>

            <div className="flex flex-col space-y-3 mt-4 w-full px-4">
              {isLoggedIn ? (
                <>
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 rounded-full border-2 border-orange-400 flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold">
                      <span className="text-lg">
                        {getUserInitials(getUserDisplayName())}
                      </span>
                    </div>
                    <div>
                      <div className="font-bold text-gray-800">{getUserDisplayName()}</div>
                      <div className="text-sm text-gray-500">{getUserEmail()}</div>
                      <div className="text-xs text-blue-600 font-semibold uppercase">
                        {getUserRole() === "employer" ? "Employer" : getUserRole() === "talent" ? "Talent" : getUserRole()}
                      </div>
                    </div>
                  </div>
                  
                  {getUserRole() === 'employer' ? (
                    <Link 
                      to="/EmplyeProfile" 
                      className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors"
                      onClick={toggleMenu}
                    >
                      <span className="mr-3">🏢</span>
                      <span className="font-medium">Employer Dashboard</span>
                    </Link>
                  ) : getUserRole() === 'talent' ? (
                    <Link 
                      to="/Talentpro" 
                      className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors"
                      onClick={toggleMenu}
                    >
                      <span className="mr-3">👨‍💻</span>
                      <span className="font-medium">Talent Profile</span>
                    </Link>
                  ) : null}
                  
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full p-3 hover:bg-red-50 rounded-lg transition-colors text-left"
                  >
                    <span className="mr-3">🚪</span>
                    <span className="font-medium text-red-600">Log out</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => { navigate("/login"); toggleMenu(); }}
                    className="bg-[#0033A1] hover:bg-[#0033A1]/90 transition duration-200 px-4 py-2 text-base text-white rounded-lg w-full"
                  >
                    Login
                  </button>

                  <button
                    onClick={() => { navigate("/Hire"); toggleMenu(); }}
                    className="bg-[#B3FE4A] hover:bg-[#B3FE4A]/90 transition duration-200 px-4 py-2 text-base text-black rounded-lg w-full"
                  >
                    Register
                  </button>
                </>
              )}
            </div>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Header;
