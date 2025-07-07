// Authentication utility functions

/**
 * Validates JWT token format and returns the token if valid
 * @returns {string} The JWT token
 * @throws {Error} If token is invalid or missing
 */
export const validateAndGetToken = () => {
  const token = localStorage.getItem('jwtToken');
  
  if (!token) {
    throw new Error('No authentication token found. Please log in.');
  }
  
  // Basic JWT format validation (should have 3 parts separated by dots)
  const tokenParts = token.split('.');
  if (tokenParts.length !== 3) {
    // Clear corrupted token
    clearAuthData();
    throw new Error('Invalid token format. Please log in again.');
  }
  
  // Check if token is not empty or just whitespace
  if (!token.trim()) {
    clearAuthData();
    throw new Error('Empty token found. Please log in again.');
  }
  
  return token;
};

/**
 * Clears all authentication data from storage
 */
export const clearAuthData = () => {
  localStorage.removeItem('jwtToken');
  localStorage.removeItem('userData');
  sessionStorage.clear();
};

/**
 * Handles authentication errors by clearing data and redirecting
 * @param {Error} error - The authentication error
 */
export const handleAuthError = (error) => {
  console.error('Authentication error:', error);
  clearAuthData();
  
  // Redirect to login
  window.location.href = '/login';
};

/**
 * Checks if user is authenticated
 * @returns {boolean} True if user has valid token
 */
export const isAuthenticated = () => {
  try {
    const token = validateAndGetToken();
    return !!token;
  } catch (error) {
    return false;
  }
};

/**
 * Gets the current user data from localStorage
 * @returns {Object|null} User data or null if not found
 */
export const getCurrentUser = () => {
  try {
    const userData = localStorage.getItem('userData');
    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error('Error parsing user data:', error);
    clearAuthData();
    return null;
  }
};

/**
 * Gets the current user role from localStorage
 * @returns {string|null} User role or null if not found
 */
export const getUserRole = () => {
  try {
    const userData = localStorage.getItem('userData');
    if (userData) {
      const parsed = JSON.parse(userData);
      return parsed.role || null;
    }
    return null;
  } catch (error) {
    console.error('Error getting user role:', error);
    return null;
  }
};

/**
 * Checks if user session is still valid
 * @returns {boolean} True if session is valid
 */
export const isSessionValid = () => {
  try {
    const userData = localStorage.getItem('userData');
    if (!userData) return false;
    
    const parsed = JSON.parse(userData);
    if (!parsed.loginTime) return false;
    
    const loginTime = new Date(parsed.loginTime);
    const currentTime = new Date();
    const timeDiff = currentTime.getTime() - loginTime.getTime();
    
    // Session timeout: 24 hours
    const SESSION_TIMEOUT_DURATION = 24 * 60 * 60 * 1000;
    
    return timeDiff < SESSION_TIMEOUT_DURATION;
  } catch (error) {
    console.error('Error checking session validity:', error);
    return false;
  }
};

/**
 * Logs out the user and redirects to login
 */
export const logout = () => {
  clearAuthData();
  window.location.href = '/login';
};

/**
 * Refreshes the user session by updating login time
 */
export const refreshSession = () => {
  try {
    const userData = localStorage.getItem('userData');
    if (userData) {
      const parsed = JSON.parse(userData);
      const updatedUserData = {
        ...parsed,
        loginTime: new Date().toISOString()
      };
      localStorage.setItem('userData', JSON.stringify(updatedUserData));
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error refreshing session:', error);
    return false;
  }
}; 