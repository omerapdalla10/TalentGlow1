import React, { createContext, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [sessionTimeout, setSessionTimeout] = useState(null);
  const location = useLocation();

  // Session timeout duration (24 hours in milliseconds)
  const SESSION_TIMEOUT_DURATION = 24 * 60 * 60 * 1000;

  useEffect(() => {
    // Check localStorage for user info
    const token = localStorage.getItem("jwtToken");
    const userData = localStorage.getItem("userData");
    
    if (token && userData) {
      try {
        const parsedUserData = JSON.parse(userData);
        
        // Check if session has expired
        if (parsedUserData.loginTime) {
          const loginTime = new Date(parsedUserData.loginTime);
          const currentTime = new Date();
          const timeDiff = currentTime.getTime() - loginTime.getTime();
          
          if (timeDiff > SESSION_TIMEOUT_DURATION) {
            // Session expired, logout automatically
            logout();
            return;
          }
        }
        
        setUser(parsedUserData);
        
        // Set up session timeout
        setupSessionTimeout(parsedUserData.loginTime);
      } catch (error) {
        console.error("Error parsing user data:", error);
        logout();
      }
    } else {
      setUser(null);
    }
  }, [location.pathname]);

  const setupSessionTimeout = (loginTime) => {
    if (loginTime) {
      const loginDate = new Date(loginTime);
      const timeoutTime = loginDate.getTime() + SESSION_TIMEOUT_DURATION;
      const currentTime = new Date().getTime();
      const remainingTime = timeoutTime - currentTime;
      
      if (remainingTime > 0) {
        const timeout = setTimeout(() => {
          logout();
          alert("Your session has expired. Please log in again.");
        }, remainingTime);
        
        setSessionTimeout(timeout);
      } else {
        // Session already expired
        logout();
      }
    }
  };

  const login = (userData, token) => {
    // Clear any existing timeout
    if (sessionTimeout) {
      clearTimeout(sessionTimeout);
    }
    
    localStorage.setItem("jwtToken", token);
    localStorage.setItem("userData", JSON.stringify(userData));
    setUser(userData);
    
    // Set up new session timeout
    setupSessionTimeout(userData.loginTime);
  };

  const logout = () => {
    // Clear timeout
    if (sessionTimeout) {
      clearTimeout(sessionTimeout);
      setSessionTimeout(null);
    }
    
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("userData");
    setUser(null);
    
    // Redirect to login page
    window.location.href = "/login";
  };

  const refreshSession = () => {
    if (user) {
      const updatedUserData = {
        ...user,
        loginTime: new Date().toISOString()
      };
      
      const token = localStorage.getItem("jwtToken");
      login(updatedUserData, token);
    }
  };

  return (
    <UserContext.Provider value={{ user, login, logout, refreshSession }}>
      {children}
    </UserContext.Provider>
  );
}; 