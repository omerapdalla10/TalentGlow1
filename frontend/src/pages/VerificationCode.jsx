import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
import imgLogo from '../assets/Logo.png';

function VerificationCode() {
  const [verificationCode, setVerificationCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  // Get user data from location state
  const userData = location.state?.userData;

  useEffect(() => {
    if (!userData) {
      navigate('/login');
    }
  }, [userData, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!verificationCode.trim()) {
      setError('Please enter the verification code');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const response = await fetch('http://localhost:3000/api/v1/auth/verify-code', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: userData.email,
          verificationCode: verificationCode
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Store the token if provided
        if (data.token) {
          localStorage.setItem('jwtToken', data.token);
        }
        
        // Redirect to success page
        navigate('/verification-success', { 
          state: { userData: userData } 
        });
      } else {
        setError(data.message || 'Verification failed');
      }
    } catch (err) {
      setError('An error occurred during verification');
    } finally {
      setLoading(false);
    }
  };

  if (!userData) {
    return null;
  }

  return (
    <>
      <div className='flex justify-between pt-5 px-20 items-center bg-gradient-to-t from-[#0033A1]/10 to-[#0033A1]/10'>
        <div> 
          <Link to="/Home"><img className='w-[100px]' src={imgLogo} alt="OIM ONU Migration Logo" /></Link>
        </div>
        <div className='flex'>
          <ul className='flex px-5 gap-7 mt-2 text-gray-700'>
            <Link to="/Home"><li className='text-[#0033A1]'>Home</li></Link>
            <Link to="/Pricing"><li className='text-[#0033A1]'>Pricing</li></Link>
            <Link to="/Contact"><li className=''>Contact</li></Link>
          </ul>
          <div>
            <button onClick={() => navigate('/login')} className='bg-[#0033A1] hover:bg-[#0033A1]/90 transition duration-200 px-8 py-2 text-base text-white rounded-lg'>Get Started</button>
          </div>
        </div>
      </div>

      <div className="min-h-screen pt-20 pb-20 flex items-center justify-center bg-gradient-to-b from-[#0033A1]/10 to-white">
        <div className="bg-white rounded-2xl border border-[#0033A1]/30 shadow-md p-8 w-full max-w-md mx-4">
          <h2 className="text-3xl font-bold text-center mb-2">Verify Your Account</h2>
          <p className="text-center text-gray-600 mb-6">
            Please enter the verification code sent to your email
          </p>
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Verification Code
              </label>
              <input
                type="text"
                placeholder="Enter 6-digit code"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0033A1] focus:border-[#0033A1] text-center text-lg font-mono tracking-widest"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                maxLength="6"
                required
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#0033A1] text-white py-3 rounded-lg font-semibold hover:bg-[#0033A1]/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loading || !verificationCode.trim()}
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Verifying...
                </div>
              ) : (
                'Verify Account'
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm mb-2">
              Didn't receive the code?
            </p>
            <button
              onClick={() => navigate('/login')}
              className="text-[#0033A1] hover:text-[#0033A1]/80 font-medium text-sm transition"
            >
              Resend Code
            </button>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => navigate('/login')}
              className="text-gray-500 hover:text-gray-700 text-sm transition"
            >
              ← Back to Login
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default VerificationCode; 