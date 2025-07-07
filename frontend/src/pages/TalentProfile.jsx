import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function TalentProfile() {
  const [profileData, setProfileData] = useState(null);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // Add loading state
  const [loading, setLoading] = useState(false);

  // State for editable fields
  const [skills, setSkills] = useState([]);
  const [experience, setExperience] = useState('');
  const [availability, setAvailability] = useState('');

  // Fetch Talent Profile
  useEffect(() => {
    const fetchTalentProfile = async () => {
      try {
        setLoading(true);
        setError(null);

        const token = localStorage.getItem('jwtToken');
        if (!token) {
          throw new Error('Authentication token not found. Please log in.');
        }

        const response = await fetch('http://localhost:3000/api/v1/talents/me', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        // SAFETY: Check for all nulls before accessing profile fields
        const profileObj = result?.data?.profile;
        setProfileData(result.data || {});
        setSkills(Array.isArray(profileObj?.skills) ? profileObj.skills : []);
        setExperience(profileObj?.experience ?? '');
        setAvailability(profileObj?.availability ?? '');
        if (!profileObj) {
          setError("Profile not found for this user.");
        }
      } catch (err) {
        console.error("Error fetching talent profile:", err);
        setError("Could not load profile data: " + err.message);

        // If JWT is malformed, clear token and redirect to login
        if (err.message && err.message.toLowerCase().includes("jwt malformed")) {
          localStorage.removeItem('jwtToken');
          window.location.href = "/login";
        }
      } finally {
        setLoading(false);
      }
    };

    fetchTalentProfile();
  }, []); // Empty dependency array means this effect runs once after the initial render

  // Handle Profile Update (PATCH request)
  const handleUpdateProfile = async (e) => {
    e.preventDefault(); // Prevent default form submission

    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem('jwtToken');
      if (!token) {
        throw new Error('Authentication token not found. Please log in.');
      }

      const updatedData = {
        skills,
        experience: Number(experience), // Ensure experience is a number
        availability
      };

      console.log('Sending update data:', updatedData);

      const response = await fetch('http://localhost:3000/api/v1/talents/me', {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log('Received update response:', result);
      if (result.status === "success") {
        setProfileData(result.data); // Update local state with the new profile data
        setIsEditing(false); // Exit editing mode
        alert('Profile updated successfully!');
      } else {
        setError("Failed to update profile: " + (result.message || "Unknown error"));
      }
    } catch (err) {
      console.error("Error updating talent profile:", err);
      setError("Could not update profile data: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-gray-600">Loading profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-red-500">Error: {error}</p>
      </div>
    );
  }

  // Destructure data for easier access
  const profile = profileData?.profile || {};
  const stats = profileData?.stats || {};

  // Map stats from API to your UI structure
  const uiStats = [
    { label: 'Profile Views', value: 0 }, // Placeholder if not from API
    { label: 'Job Applications', value: stats?.totalJobsApplied || 0 },
    { label: 'Active Interviews', value: 0 }, // Placeholder if not from API
    { label: 'Avg. Response Time', value: stats?.avgResponseTime ? `${stats.avgResponseTime} Days` : 'N/A' },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Search Bar */}
      <div className="w-full px-8 pt-6">
        <input
          type="text"
          placeholder="Search your course here..."
          className="w-full max-w-2xl rounded-full border border-gray-200 px-6 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-[#FAFAFA]"
        />
      </div>

      {/* Main Content */}
      <div className="flex flex-1 gap-6 px-8 py-6">
        {/* Left Side */}
        <div className="flex-1">
          {/* Banner */}
          <div className="bg-[#0033A1] rounded-xl text-white px-8 py-6 mb-6 relative overflow-hidden">
            <div className="font-semibold text-sm mb-2">ONLINE COURSE</div>
            <div className="text-2xl md:text-3xl font-bold leading-tight">🌟 Talented & Ready? Land Your<br />Dream Job with Us Today!</div>
            <div className="absolute right-8 top-8 opacity-20 text-7xl select-none">✦✦✦</div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            {uiStats.map((stat, idx) => (
              <div key={idx} className="bg-[#F7F8FA] rounded-lg py-2 px-2 flex flex-row items-start gap-3 border border-gray-100">
                <div className="relative w-10 h-10 mt-2 rounded-full">
                  <img className='w-full h-full rounded-full bg-[#ffff] object-cover' src="ArrowRise.png" alt="" />
                </div>
                <div className="flex flex-col">
                  <div className="text-sm text-gray-600">{stat.label}</div>
                  <div className="text-xl font-bold text-[#0033A1]">{stat.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Recommended Jobs */}
          <div className="mb-2 mt-6">
            <div className="text-[#0033A1] font-semibold text-base">Recommended Jobs</div>
            <div className="text-xs text-gray-500">Opportunities tailored for you.</div>
          </div>

          {/* Job Cards */}
          {[1, 2, 3].map((_, idx) => (
            <div key={idx} className="bg-white border border-[#E5E7EB] rounded-xl px-6 py-5 mb-4 flex flex-col md:flex-row md:items-center justify-between shadow-sm">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-pink-100 text-pink-600 rounded-full px-2 py-0.5 text-xs font-semibold">Chris Co.</span>
                </div>
                <Link to='/JobPro'><div className="text-xl font-bold text-[#0033A1] mb-2">Senior Motion Graphics Designer</div></Link>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="bg-[#F7F8FA] rounded-full px-3 py-1">6 Years Experience</span>
                  <span className="bg-[#F7F8FA] rounded-full px-3 py-1">Full-Time</span>
                  <span className="bg-[#F7F8FA] rounded-full px-3 py-1">Expert</span>
                  <span className="bg-[#F7F8FA] rounded-full px-3 py-1">Adobe XD</span>
                </div>
              </div>
              <div className="flex flex-col items-end mt-4 md:mt-0">
                <div className="text-[#0033A1] text-2xl font-bold">$145k<small className="text-base font-normal">/Yearly</small></div>
                <div className="text-xs text-gray-500 mt-1">Mogadishu, Somalia</div>
              </div>
            </div>
          ))}

          <Link to="/Reccoment"><button className="w-full bg-[#0033A1] text-white rounded-lg py-3 font-semibold mt-2 hover:bg-[#0033A1]/90 transition">Browse All Jobs</button></Link>
        </div>

        {/* Right Side */}
        <div className="w-full md:w-[350px] flex-shrink-0">
          {/* Profile Card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4 flex flex-col items-center">
            {/* Profile Image with custom border */}
            <div className="relative w-20 h-20 mb-2 flex items-center justify-center">
              <div className="absolute inset-0 border-8 rounded-full" style={{
                borderTop: '8px solid #dc2626',
                borderLeft: '8px solid white',
                borderRight: '8px solid #dc2626',
                borderBottom: '8px solid white',
                boxSizing: 'border-box',
              }} />
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="Profile"
                className="relative w-16 h-16 rounded-full object-cover z-10"
              />
            </div>
            <div className="font-semibold text-lg text-gray-800 mt-2">Good Morning, {profile?.name || 'Guest'}</div>
            <div className="text-xs text-gray-500 text-center mb-3">{profile?.title || 'No Title Available'}</div>

            {/* Profile editing section */}
            {!isEditing ? (
              <>
                <div className="flex gap-4 mt-2">
                  <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-[#0033A1]">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="currentColor" d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2m6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5z"/></svg>
                  </button>
                  <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-[#0033A1]">
                    <svg className='w-5' xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 14 14"><g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" fillRule="evenodd"><circle cx="3.5" cy="7" r=".5"/><circle cx="6.75" cy="7" r=".5"/><circle cx="10" cy="7" r=".5"/><path d="M7 .5a6.5 6.5 0 0 0-5.41 10.1L.5 13.5l3.65-.66A6.5 6.5 0 1 0 7 .5Z"/></g></svg>
                  </button>
                  <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-[#0033A1]">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="currentColor" d="M12 12q-1.65 0-2.825-1.175T8 8t1.175-2.825T12 4t2.825 1.175T16 8t-1.175 2.825T12 12m-8 6v-.8q0-.85.438-1.562T5.6 14.55q1.55-.775 3.15-1.162T12 13t3.25.388t3.15 1.162q.725.375 1.163 1.088T20 17.2v.8q0 .825-.587 1.413T18 20H6q-.825 0-1.412-.587T4 18"/></svg>
                  </button>
                </div>
                <button
                  onClick={() => setIsEditing(true)}
                  className="mt-4 bg-blue-500 text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-blue-600 transition"
                >
                  Edit Profile
                </button>
              </>
            ) : (
              <form onSubmit={handleUpdateProfile} className="w-full mt-4 space-y-3">
                <div>
                  <label htmlFor="skills" className="block text-sm font-medium text-gray-700">Skills (comma-separated)</label>
                  <input
                    type="text"
                    id="skills"
                    value={skills.join(', ')}
                    onChange={(e) => setSkills(e.target.value.split(',').map(s => s.trim()))}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="e.g., React, Vue, Node.js"
                  />
                </div>
                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-gray-700">Experience (Years)</label>
                  <input
                    type="number"
                    id="experience"
                    value={experience || ''}
                    onChange={(e) => setExperience(e.target.value)}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="e.g., 4"
                  />
                </div>
                <div>
                  <label htmlFor="availability" className="block text-sm font-medium text-gray-700">Availability</label>
                  <select
                    id="availability"
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  >
                    <option value="">Select Availability</option>
                    <option value="Immediate">Immediate</option>
                    <option value="1-2 Weeks">1-2 Weeks</option>
                    <option value="2-4 Weeks">2-4 Weeks</option>
                    <option value="More than 4 Weeks">More than 4 Weeks</option>
                  </select>
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      // Reset states if canceling edits
                      setSkills(profileData.profile?.skills || []);
                      setExperience(profileData.profile?.experience || '');
                      setAvailability(profileData.profile?.availability || '');
                    }}
                    className="bg-gray-300 text-gray-800 rounded-lg px-4 py-2 text-sm font-semibold hover:bg-gray-400 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-[#0033A1] text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-[#0033A1]/90 transition"
                    disabled={loading}
                  >
                    {loading ? 'Updating...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* My Applications */}
          <div className="bg-[#EFFFCC] rounded-2xl p-6 pt-20 flex flex-col items-center min-h-[520px]">
            <div className="font-semibold text-gray-700 mb-2">My Applications</div>
            {stats?.totalJobsApplied > 0 ? (
              <div className="text-md text-gray-700 text-center mb-52">You have applied to {stats.totalJobsApplied} jobs.</div>
            ) : (
              <div className="text-xs text-gray-500 text-center mb-52">You haven't applied to any jobs yet. Start exploring!</div>
            )}
            <button className="bg-[#0033A1] text-white rounded-lg px-6 py-2 text-sm font-semibold hover:bg-[#0033A1]/90 transition">View Application History</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TalentProfile;