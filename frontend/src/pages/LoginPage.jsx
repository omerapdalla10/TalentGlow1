import React, { useState, useContext, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { UserContext } from "../context/UserContext";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [verificationLink, setVerificationLink] = useState("");
  const [showVerificationLink, setShowVerificationLink] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { user, login } = useContext(UserContext);

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      if (user.role === "employer") {
        navigate("/EmplyeProfile");
      } else if (user.role === "talent") {
        navigate("/Talentpro");
      } else {
        navigate("/dashboard");
      }
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setVerificationLink("");
    setShowVerificationLink(false);
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3000/api/v1/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Save user data and token using UserContext
        const userData = {
          ...data.data.user,
          role: data.data.user.role,
          loginTime: new Date().toISOString()
        };
        
        login(userData, data.token);

        // ✅ Add a slight delay before navigation
        setTimeout(() => {
          if (data.data.user.role === "employer") {
            navigate("/EmplyeProfile");
          } else if (data.data.user.role === "talent") {
            navigate("/Talentpro");
          } else {
            navigate("/dashboard");
          }
        }, 300); // 300ms is enough
      } else {
        // Login failed - display error message from the server
        console.error("Login failed:", data);

        // Check if it's an email verification error with verification link
        if (
          data.message &&
          data.message.includes("verification link") &&
          data.verificationLink
        ) {
          setError(data.message);
          setVerificationLink(data.verificationLink);
          setShowVerificationLink(true);
        } else {
          setError(
            data.message || "Invalid email or password. Please try again."
          );
        }
      }
    } catch (err) {
      // Network error or other unexpected issues
      console.error("An error occurred during login:", err);
      setError("An unexpected error occurred. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerificationClick = () => {
    if (verificationLink) {
      window.open(verificationLink, "_blank");
    }
  };

  // If user is already logged in, show loading or redirect
  if (user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div>
        <h1 className="text-4xl font-bold text-center mb-2">
          Sign in to your account
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Welcome back! Please sign in to access your account.
        </p>
        <div className="bg-white rounded-xl shadow-md p-8 w-full max-w-md mx-auto">
          {/* Display error message if present */}
          {error && (
            <div
              className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4"
              role="alert"
            >
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          {/* Display verification link if available */}
          {showVerificationLink && verificationLink && (
            <div
              className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded relative mb-4"
              role="alert"
            >
              <p className="mb-2">
                Click the button below to verify your email:
              </p>
              <button
                onClick={handleVerificationClick}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
              >
                Verify Email
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email Address"
              className="w-full mb-4 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0033A1]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full mb-4 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0033A1]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
            />
            <div className="flex items-center justify-between mb-4">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span className="text-sm">Remember me</span>
              </label>
              <Link
                to="/forgot-password"
                className="text-sm text-gray-500 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <button
              type="submit"
              className="w-full bg-[#0033A1] text-white py-3 rounded-lg font-semibold mb-4 hover:bg-[#0033A1]/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Signing In...
                </div>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <button className="w-full flex items-center justify-center border border-gray-200 py-3 rounded-lg mb-4 bg-gray-50 hover:bg-gray-100 transition">
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-5 h-5 mr-2"
            />
            <span className="font-medium text-gray-700">
              Sign in with Google
            </span>
          </button>
          <p className="text-center text-gray-500 text-sm">
            Don&apos;t have an account?{" "}
            <Link
              to="/signup"
              className="text-[#0033A1] font-medium hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
