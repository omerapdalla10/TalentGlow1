import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
// Toast for feedback
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// import { Dialog } from '@headlessui/react'; // REMOVE THIS LINE

// Skeleton Loader Component
function TalentProfileSkeleton() {
    return (
        <div className="min-h-screen bg-white flex flex-col animate-pulse">
            {/* Search Bar Skeleton */}
            <div className="w-full px-8 pt-6">
                <div className="w-full max-w-2xl h-10 rounded-full bg-gray-200" />
            </div>
            <div className="flex flex-1 gap-6 px-8 py-6">
                {/* Left Side Skeleton */}
                <div className="flex-1">
                    {/* Banner */}
                    <div className="bg-gray-200 rounded-xl h-32 mb-6 w-full" />
                    {/* Stats Cards */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        {[...Array(4)].map((_, idx) => (
                            <div key={idx} className="bg-gray-100 rounded-lg py-6 px-2 flex flex-row items-start gap-3 border border-gray-100">
                                <div className="w-10 h-10 rounded-full bg-gray-200" />
                                <div className="flex flex-col gap-2">
                                    <div className="h-3 w-20 bg-gray-200 rounded" />
                                    <div className="h-5 w-12 bg-gray-300 rounded" />
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Recommended Jobs Skeleton */}
                    <div className="mb-2 mt-6">
                        <div className="h-4 w-40 bg-gray-200 rounded mb-1" />
                        <div className="h-3 w-24 bg-gray-100 rounded" />
                    </div>
                    {[...Array(3)].map((_, idx) => (
                        <div key={idx} className="bg-gray-100 border border-[#E5E7EB] rounded-xl px-6 py-5 mb-4 flex flex-col md:flex-row md:items-center justify-between shadow-sm">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="h-3 w-24 bg-gray-200 rounded-full" />
                                </div>
                                <div className="h-5 w-40 bg-gray-300 rounded mb-2" />
                                <div className="flex flex-wrap gap-2 text-xs">
                                    {[...Array(3)].map((_, sIdx) => (
                                        <span key={sIdx} className="bg-gray-200 rounded-full px-6 py-2 inline-block h-4 w-16" />
                                    ))}
                                </div>
                            </div>
                            <div className="flex flex-col items-end mt-4 md:mt-0">
                                <div className="h-6 w-20 bg-gray-200 rounded mb-2" />
                                <div className="h-3 w-16 bg-gray-100 rounded" />
                            </div>
                        </div>
                    ))}
                    <div className="w-full h-12 bg-gray-200 rounded-lg mt-2" />
                </div>
                {/* Right Side Skeleton */}
                <div className="w-full md:w-[350px] flex-shrink-0">
                    {/* Profile Card Skeleton */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4 flex flex-col items-center">
                        <div className="relative w-20 h-20 mb-2 flex items-center justify-center">
                            <div className="absolute inset-0 border-8 rounded-full border-gray-200" />
                            <div className="relative w-16 h-16 rounded-full bg-gray-200 z-10" />
                        </div>
                        <div className="h-4 w-32 bg-gray-200 rounded mt-2 mb-2" />
                        <div className="h-3 w-24 bg-gray-100 rounded mb-3" />
                        <div className="flex gap-4 mt-2">
                            {[...Array(3)].map((_, idx) => (
                                <div key={idx} className="w-10 h-10 rounded-full bg-gray-200" />
                            ))}
                        </div>
                        <div className="w-24 h-8 bg-gray-300 rounded-lg mt-4" />
                    </div>
                    {/* My Applications Skeleton */}
                    <div className="bg-gray-100 rounded-2xl p-6 pt-20 flex flex-col items-center min-h-[520px]">
                        <div className="h-4 w-32 bg-gray-200 rounded mb-2" />
                        <div className="h-3 w-40 bg-gray-200 rounded mb-52" />
                        <div className="w-40 h-8 bg-gray-300 rounded-lg" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function TalentProfile() {
    const [profileData, setProfileData] = useState(null);
    const [error, setError] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    // Add loading state for the whole page
    const [loading, setLoading] = useState(true); // Set to true initially

    // State for recommended jobs
    const [recommendedJobs, setRecommendedJobs] = useState([]);
    const [jobsLoading, setJobsLoading] = useState(false);
    const [jobsError, setJobsError] = useState(null);
    // Add state for visible jobs
    const [visibleJobs, setVisibleJobs] = useState(3);

    // State for editable fields
    const [skills, setSkills] = useState([]);
    const [experience, setExperience] = useState('');
    const [availability, setAvailability] = useState('');
    
    // New state variables for additional fields
    const [location, setLocation] = useState('');
    const [expectedSalary, setExpectedSalary] = useState('');
    const [employmentType, setEmploymentType] = useState('');
    const [languages, setLanguages] = useState([]);
    const [educationLevel, setEducationLevel] = useState('');
    const [workPreferences, setWorkPreferences] = useState({
        remoteWork: true,
        travelWillingness: false,
        relocationWillingness: false
    });

    // Modal state
    const [showEditModal, setShowEditModal] = useState(false);
    const [showProfileModal, setShowProfileModal] = useState(false);

    // Chips input for skills
    const handleSkillAdd = (e) => {
        if (e.key === 'Enter' && e.target.value.trim()) {
            if (!skills.includes(e.target.value.trim())) {
                setSkills([...skills, e.target.value.trim()]);
            }
            e.target.value = '';
        }
    };
    const handleSkillRemove = (idx) => {
        setSkills(skills.filter((_, i) => i !== idx));
    };

    // Fetch Talent Profile and Recommended Jobs
    useEffect(() => {
        const fetchAllData = async () => {
            setLoading(true);
            setError(null);
            setJobsError(null);

            const token = localStorage.getItem('jwtToken');
            if (!token) {
                setError('Authentication token not found. Please log in.');
                setLoading(false);
                // Optionally redirect to login page
                // window.location.href = "/login";
                return;
            }

            // --- Fetch Talent Profile ---
            try {
                const profileResponse = await fetch('http://localhost:3000/api/v1/talents/me', {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });

                if (!profileResponse.ok) {
                    const errorData = await profileResponse.json();
                    throw new Error(errorData.message || `HTTP error! status: ${profileResponse.status}`);
                }

                const profileResult = await profileResponse.json();
                const profileObj = profileResult?.data?.profile;
                setProfileData(profileResult.data || {});
                setSkills(Array.isArray(profileObj?.skills) ? profileObj.skills : []);
                setExperience(profileObj?.experience ?? '');
                setAvailability(profileObj?.availability ?? '');
                if (!profileObj) {
                    setError("Profile not found for this user.");
                }
            } catch (err) {
                console.error("Error fetching talent profile:", err);
                setError("Could not load profile data: " + err.message);
                if (err.message && err.message.toLowerCase().includes("jwt malformed")) {
                    localStorage.removeItem('jwtToken');
                    window.location.href = "/login";
                }
            }

            // --- Fetch Recommended Jobs ---
            try {
                setJobsLoading(true);
                const jobsResponse = await fetch('http://localhost:3000/api/v1/talents/matched-jobs', {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });

                if (!jobsResponse.ok) {
                    const errorData = await jobsResponse.json();
                    throw new Error(errorData.message || `HTTP error! status: ${jobsResponse.status}`);
                }

                const jobsResult = await jobsResponse.json();
                console.log("Recommended jobs result:", jobsResult);
                if (
                    jobsResult.status === 'success' &&
                    jobsResult.data &&
                    Array.isArray(jobsResult.data.data)
                ) {
                    setRecommendedJobs(jobsResult.data.data);
                } else {
                    setJobsError("No recommended jobs found or unexpected data format.");
                }
            } catch (err) {
                console.error("Error fetching recommended jobs:", err);
                setJobsError("Could not load recommended jobs: " + err.message);
            } finally {
                setJobsLoading(false);
            }
            setLoading(false); // All initial data fetching complete
        };

        fetchAllData();
    }, []); // Empty dependency array means this effect runs once after the initial render

    // Handle Profile Update (PATCH request)
    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            setError(null);
            const token = localStorage.getItem('jwtToken');
            if (!token) throw new Error('Authentication token not found. Please log in.');
            const updatedData = {
                skills,
                experience: Number(experience),
                availability
            };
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
            if (result.status === "success") {
                setProfileData(result.data);
                setIsEditing(false);
                setShowEditModal(false);
                toast.success('Profile updated successfully!');
            } else {
                setError("Failed to update profile: " + (result.message || "Unknown error"));
                toast.error("Failed to update profile: " + (result.message || "Unknown error"));
            }
        } catch (err) {
            setError("Could not update profile data: " + err.message);
            toast.error("Could not update profile data: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <TalentProfileSkeleton />;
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
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick pauseOnFocusLoss draggable pauseOnHover />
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

                    {/* Recommended Jobs Section */}
                    <div className="mb-2 mt-6">
                        <div className="text-[#0033A1] font-semibold text-base">Recommended Jobs</div>
                        <div className="text-xs text-gray-500">Opportunities tailored for you.</div>
                    </div>

                    {jobsLoading ? (
                        <div className="text-gray-600 text-center py-4">Loading recommended jobs...</div>
                    ) : jobsError ? (
                        <div className="text-red-500 text-center py-4">Error loading recommended jobs: {jobsError}</div>
                    ) : recommendedJobs.length > 0 ? (
                        <>
                            {recommendedJobs.slice(0, visibleJobs).map((job) => (
                                <div key={job._id} className="bg-white border border-[#E5E7EB] rounded-xl px-6 py-5 mb-4 flex flex-col md:flex-row md:items-center justify-between shadow-sm transition-transform hover:scale-[1.01] hover:shadow-md">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            {/* Show company name from populated data */}
                                            <span className="bg-pink-100 text-pink-600 rounded-full px-2 py-0.5 text-xs font-semibold">
                                                {job.employerId?.userId?.fullName || 'Employer'}
                                            </span>
                                        </div>
                                        <Link to={`/JobPro/${job._id}`}><div className="text-xl font-bold text-[#0033A1] mb-2 hover:underline cursor-pointer">{job.title}</div></Link>
                                        <div className="flex flex-wrap gap-2 text-xs">
                                            {job.experience && <span className="bg-[#F7F8FA] rounded-full px-3 py-1">{job.experience} Years Experience</span>}
                                            {job.employmentType && <span className="bg-[#F7F8FA] rounded-full px-3 py-1">{job.employmentType}</span>}
                                            {job.level && <span className="bg-[#F7F8FA] rounded-full px-3 py-1">{job.level}</span>}
                                            {Array.isArray(job.requiredSkills) && job.requiredSkills.map((skill, sIdx) => (
                                                <span key={sIdx} className="bg-[#F7F8FA] rounded-full px-3 py-1">{skill}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end mt-4 md:mt-0">
                                        <div className="text-[#0033A1] text-2xl font-bold">${job.budget}<small className="text-base font-normal">/Yearly</small></div>
                                        <div className="text-xs text-gray-500 mt-1">{job.location}</div>
                                    </div>
                                </div>
                            ))}
                            {visibleJobs < recommendedJobs.length && (
                                <div className="flex justify-center">
                                    <button
                                        className="mt-2 mb-2 px-8 py-2 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-full font-semibold shadow-lg hover:from-blue-600 hover:to-blue-800 hover:scale-105 transition-all duration-200 flex items-center gap-2"
                                        onClick={() => setVisibleJobs(visibleJobs + 3)}
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                                        Show More
                                    </button>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="text-gray-600 text-center py-4">No recommended jobs available at this time.</div>
                    )}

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
                                className="relative w-16 h-16 rounded-full object-cover z-10 cursor-pointer"
                                onClick={() => setShowProfileModal(true)}
                            />
                        </div>
                        <div className="font-semibold text-lg text-gray-800 mt-2">Good Morning, {profile?.name || 'Guest'}</div>
                        <div className="text-xs text-gray-500 text-center mb-3">{profile?.title || 'No Title Available'}</div>

                        {/* Screening Status & Ready to Work */}
                        <div className="flex flex-wrap gap-2 mb-2 justify-center">
                            {profile?.screeningStatus && (
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${profile.screeningStatus === 'Approved' ? 'bg-green-100 text-green-700' : profile.screeningStatus === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                                    {profile.screeningStatus}
                                </span>
                            )}
                            {typeof profile?.isReadyToWork === 'boolean' && (
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${profile.isReadyToWork ? 'bg-blue-100 text-blue-700' : 'bg-gray-200 text-gray-500'}`}>
                                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><circle cx="10" cy="10" r="10" /></svg>
                                    {profile.isReadyToWork ? 'Ready to Work' : 'Not Ready'}
                                </span>
                            )}
                        </div>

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
                                    onClick={() => { setIsEditing(true); setShowEditModal(true); }}
                                    className="mt-4 bg-blue-500 text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-blue-600 transition flex items-center gap-2"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 13l6-6m2 2l-6 6m-2 2H7v-2a2 2 0 012-2h2v2a2 2 0 01-2 2z" /></svg>
                                    Edit Profile
                                </button>
                            </>
                        ) : (
                            <form onSubmit={handleUpdateProfile} className="w-full mt-4 space-y-3">
                                <div>
                                    <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-1">Skills</label>
                                    <div className="flex flex-wrap gap-2 mb-2">
                                        {skills.map((skill, idx) => (
                                            <span key={idx} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full flex items-center gap-1 text-xs">
                                                {skill}
                                                <button type="button" className="ml-1 text-blue-500 hover:text-red-500" onClick={() => handleSkillRemove(idx)}>&times;</button>
                                            </span>
                                        ))}
                                    </div>
                                    <input
                                        type="text"
                                        id="skills"
                                        onKeyDown={handleSkillAdd}
                                        placeholder="Type a skill and press Enter"
                                        className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-1">Experience (Years)</label>
                                    <input
                                        type="number"
                                        id="experience"
                                        value={experience || ''}
                                        onChange={(e) => setExperience(e.target.value)}
                                        className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="e.g., 4"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="availability" className="block text-sm font-medium text-gray-700 mb-1">Availability</label>
                                    <select
                                        id="availability"
                                        value={availability}
                                        onChange={(e) => setAvailability(e.target.value)}
                                        className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Select Availability</option>
                                        <option value="Immediate">Immediate</option>
                                        <option value="1-2 Weeks">1-2 Weeks</option>
                                        <option value="2-4 Weeks">2-4 Weeks</option>
                                        <option value="More than 4 Weeks">More than 4 Weeks</option>
                                    </select>
                                </div>
                                
                                <div>
                                    <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Preferred Location</label>
                                    <select
                                        id="location"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Select Location</option>
                                        <option value="Remote">Remote</option>
                                        <option value="Somalia">Somalia</option>
                                        <option value="Kenya">Kenya</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="expectedSalary" className="block text-sm font-medium text-gray-700 mb-1">Expected Salary (Yearly)</label>
                                    <input
                                        type="number"
                                        id="expectedSalary"
                                        value={expectedSalary || ''}
                                        onChange={(e) => setExpectedSalary(e.target.value)}
                                        className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="e.g., 50000"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="employmentType" className="block text-sm font-medium text-gray-700 mb-1">Employment Type</label>
                                    <select
                                        id="employmentType"
                                        value={employmentType}
                                        onChange={(e) => setEmploymentType(e.target.value)}
                                        className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Select Employment Type</option>
                                        <option value="Full-time">Full-time</option>
                                        <option value="Part-time">Part-time</option>
                                        <option value="Contract">Contract</option>
                                        <option value="Freelance">Freelance</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="languages" className="block text-sm font-medium text-gray-700 mb-1">Languages</label>
                                    <div className="flex flex-wrap gap-2 mb-2">
                                        {languages.map((language, idx) => (
                                            <span key={idx} className="bg-green-100 text-green-700 px-3 py-1 rounded-full flex items-center gap-1 text-xs">
                                                {language}
                                                <button type="button" className="ml-1 text-green-500 hover:text-red-500" onClick={() => setLanguages(languages.filter((_, i) => i !== idx))}>&times;</button>
                                            </span>
                                        ))}
                                    </div>
                                    <input
                                        type="text"
                                        id="languages"
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' && e.target.value.trim()) {
                                                if (!languages.includes(e.target.value.trim())) {
                                                    setLanguages([...languages, e.target.value.trim()]);
                                                }
                                                e.target.value = '';
                                            }
                                        }}
                                        placeholder="Type a language and press Enter"
                                        className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="educationLevel" className="block text-sm font-medium text-gray-700 mb-1">Education Level</label>
                                    <select
                                        id="educationLevel"
                                        value={educationLevel}
                                        onChange={(e) => setEducationLevel(e.target.value)}
                                        className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Select Education Level</option>
                                        <option value="High School">High School</option>
                                        <option value="Bachelor">Bachelor</option>
                                        <option value="Master">Master</option>
                                        <option value="PhD">PhD</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Work Preferences</label>
                                    <div className="space-y-2">
                                        <label className="flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={workPreferences.remoteWork}
                                                onChange={(e) => setWorkPreferences({...workPreferences, remoteWork: e.target.checked})}
                                                className="mr-2"
                                            />
                                            <span className="text-sm">Willing to work remotely</span>
                                        </label>
                                        <label className="flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={workPreferences.travelWillingness}
                                                onChange={(e) => setWorkPreferences({...workPreferences, travelWillingness: e.target.checked})}
                                                className="mr-2"
                                            />
                                            <span className="text-sm">Willing to travel</span>
                                        </label>
                                        <label className="flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={workPreferences.relocationWillingness}
                                                onChange={(e) => setWorkPreferences({...workPreferences, relocationWillingness: e.target.checked})}
                                                className="mr-2"
                                            />
                                            <span className="text-sm">Willing to relocate</span>
                                        </label>
                                    </div>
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
                                        className="bg-[#0033A1] text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-[#0033A1]/90 transition flex items-center gap-2"
                                        disabled={loading}
                                    >
                                        {loading && <svg className="animate-spin h-4 w-4 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path></svg>}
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

            {/* Profile Modal (React Pure) */}
            {showProfileModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
                    <div className="bg-white rounded-2xl shadow-xl max-w-md w-full mx-auto p-6 relative">
                        <button onClick={() => setShowProfileModal(false)} className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 text-2xl font-bold">&times;</button>
                        <div className="text-xl font-bold text-[#0033A1] mb-2">My Profile Details</div>
                        <div className="flex flex-col items-center mb-4">
                            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Profile" className="w-20 h-20 rounded-full object-cover mb-2" />
                            <div className="font-semibold text-lg text-gray-800">{profile?.name || 'Guest'}</div>
                            <div className="text-xs text-gray-500 mb-2">{profile?.title || 'No Title Available'}</div>
                            <div className="flex flex-wrap gap-2 mb-2 justify-center">
                                {profile?.screeningStatus && (
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${profile.screeningStatus === 'Approved' ? 'bg-green-100 text-green-700' : profile.screeningStatus === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{profile.screeningStatus}</span>
                                )}
                                {typeof profile?.isReadyToWork === 'boolean' && (
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${profile.isReadyToWork ? 'bg-blue-100 text-blue-700' : 'bg-gray-200 text-gray-500'}`}>
                                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><circle cx="10" cy="10" r="10" /></svg>
                                        {profile.isReadyToWork ? 'Ready to Work' : 'Not Ready'}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="mb-2">
                            <div className="font-semibold text-sm text-gray-700 mb-1">Skills:</div>
                            <div className="flex flex-wrap gap-2">
                                {Array.isArray(profile?.skills) && profile.skills.length > 0 ? profile.skills.map((skill, idx) => (
                                    <span key={idx} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs">{skill}</span>
                                )) : <span className="text-xs text-gray-400">No skills listed</span>}
                            </div>
                        </div>
                        <div className="mb-2">
                            <div className="font-semibold text-sm text-gray-700 mb-1">Stats:</div>
                            <ul className="text-xs text-gray-600 list-disc ml-5">
                                <li>Job Applications: {stats?.totalJobsApplied || 0}</li>
                                <li>Avg. Response Time: {stats?.avgResponseTime ? `${stats.avgResponseTime} Days` : 'N/A'}</li>
                            </ul>
                        </div>
                        <button onClick={() => setShowProfileModal(false)} className="mt-4 w-full bg-[#0033A1] text-white rounded-lg py-2 font-semibold hover:bg-[#0033A1]/90 transition">Close</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TalentProfile;