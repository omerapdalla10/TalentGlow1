import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios'; // Make sure to install axios: npm install axios or yarn add axios

function Forgetpass() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(''); // Clear previous messages
    setError('');   // Clear previous errors
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:3000/api/v1/auth/forgot-password', { email });
      setMessage(response.data.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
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
          <img src="https://i.pinimg.com/1200x/e5/c4/bb/e5c4bb8eb0bd7a33ad0c843858afc850.jpg" alt="Forgot Password Illustration" className="max-w-full h-auto z-10" />
        </div>

        {/* Right Section - Form */}
        <div className="md:w-1/2 p-8 flex flex-col justify-center items-center text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">Forgot<br />Your Password ?</h2>
          <form onSubmit={handleSubmit} className="w-full max-w-sm">
            <div className="mb-4">
              <label htmlFor="email" className="sr-only">Email Address</label>
              <input
                type="email"
                id="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500 transition-colors duration-200 text-lg"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#B3FE4A] text-[#0033A1] font-semibold py-3 rounded-lg shadow-md hover:from-orange-500 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 mb-4 no-underline disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              {isLoading ? 'SENDING...' : 'RESET PASSWORD'}
            </button>
          </form>

          {message && <p className="text-green-600 mt-2">{message}</p>}
          {error && <p className="text-red-600 mt-2">{error}</p>}

          {/* Enhanced Back to Login Link */}
          <div className="mt-6">
            <Link 
              to="/Login" 
              className="inline-flex items-center text-[#0033A1] font-semibold hover:underline transition-all duration-300"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Forgetpass;