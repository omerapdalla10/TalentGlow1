import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios'; // Make sure to install axios: npm install axios or yarn add axios

function ResetPassword() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const location = useLocation(); // Hook to access the current URL's location object
  const navigate = useNavigate(); // Hook for programmatic navigation

  // Function to extract the token from the URL's query parameters
  const getTokenFromUrl = () => {
    const params = new URLSearchParams(location.search);
    return params.get('token'); // Assuming the token is in a query parameter like ?token=abc123
  };

  const resetToken = getTokenFromUrl();

  useEffect(() => {
    // Optionally, you can check if a token exists when the component mounts
    // If no token is found, you might want to redirect them or show an error
    if (!resetToken) {
      setError('No reset token found in the URL. Please use the link from your email.');
      // You might want to redirect them to the forgot password page or login
      // navigate('/forgot-password');
    }
  }, [resetToken]); // Run only when resetToken changes or component mounts

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(''); // Clear previous messages
    setError('');   // Clear previous errors
    setIsLoading(true);

    if (!resetToken) {
      setError('Invalid or missing reset token.');
      setIsLoading(false);
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New password and confirm password do not match.');
      setIsLoading(false);
      return;
    }

    if (newPassword.length < 8) { // Example: enforce minimum password length
      setError('Password must be at least 8 characters long.');
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.patch('/api/v1/auth/reset-password', {
        token: resetToken,
        password: newPassword,
      });

      setMessage('Password reset successfully! You can now log in with your new password.');
      // You might want to automatically redirect to login after a short delay
      setTimeout(() => {
        navigate('/login');
      }, 3000); // Redirect after 3 seconds
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password. Please try again or request a new link.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg flex flex-col md:flex-row max-w-4xl w-full overflow-hidden">
        {/* Left Section - Illustration */}
        <div className="md:w-1/2 p-8 flex flex-col items-center justify-center bg-gradient-to-br from-blue-500 to-blue-700 relative text-white">
          <div className="absolute top-0 left-0 w-32 h-32 bg-blue-400 rounded-full opacity-20 transform -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-blue-400 rounded-full opacity-20 transform translate-x-1/2 translate-y-1/2"></div>
          <img src="https://i.pinimg.com/1200x/e5/c4/bb/e5c4bb8eb0bd7a33ad0c843858afc850.jpg" alt="Reset Password Illustration" className="max-w-full h-auto z-10" />
        </div>

        {/* Right Section - Form */}
        <div className="md:w-1/2 p-8 flex flex-col justify-center items-center text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">Reset<br />Your Password</h2>
          <form onSubmit={handleSubmit} className="w-full max-w-sm">
            <div className="w-full max-w-sm mb-4 space-y-4">
              <label htmlFor="newPassword" className="sr-only">New Password</label>
              <input
                type="password"
                id="newPassword"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 py-3 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500 transition-colors duration-200 text-lg"
                required
              />
              <label htmlFor="confirmPassword" className="sr-only">Confirm New Password</label>
              <input
                type="password"
                id="confirmPassword"
                placeholder="Confirm New Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500 transition-colors duration-200 text-lg"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full max-w-sm bg-gradient-to-r from-orange-400 to-orange-600 text-white font-semibold py-3 rounded-lg shadow-md hover:from-orange-500 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              {isLoading ? 'SETTING PASSWORD...' : 'SET NEW PASSWORD'}
            </button>
          </form>

          {message && <p className="text-green-600 mt-2">{message}</p>}
          {error && <p className="text-red-600 mt-2">{error}</p>}

          <Link to="/login" className="text-gray-500 text-sm hover:underline mt-4">
            Back to signin
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;