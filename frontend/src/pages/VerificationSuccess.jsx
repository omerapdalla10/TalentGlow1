import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function VerificationSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const userData = location.state?.userData;

  useEffect(() => {
    if (!userData) {
      navigate('/login');
      return;
    }

    // Auto redirect after 3 seconds
    const timer = setTimeout(() => {
      if (userData.role === 'employer') {
        navigate('/employer-profile');
      } else if (userData.role === 'talent') {
        navigate('/talent-profile');
      } else {
        navigate('/dashboard');
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [userData, navigate]);

  if (!userData) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Success Message */}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Verification Successful!
        </h1>
        
        <p className="text-gray-600 mb-6">
          Welcome to Talent Glow, <span className="font-semibold">{userData.fullName}</span>! 
          Your verification has been completed successfully.
        </p>

        {/* Loading Animation */}
        <div className="flex items-center justify-center mb-6">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600"></div>
          <span className="ml-2 text-sm text-gray-500">
            Redirecting to your dashboard...
          </span>
        </div>

        {/* Manual Navigation */}
        <div className="space-y-3">
          <button
            onClick={() => {
              if (userData.role === 'employer') {
                navigate('/employer-profile');
              } else if (userData.role === 'talent') {
                navigate('/talent-profile');
              } else {
                navigate('/dashboard');
              }
            }}
            className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition"
          >
            Continue to Dashboard
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition"
          >
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default VerificationSuccess; 