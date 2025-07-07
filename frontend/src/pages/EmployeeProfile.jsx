import React, { useState, useEffect } from 'react';
import { BsBriefcase, BsLightningCharge, BsClockHistory } from 'react-icons/bs';
import { validateAndGetToken, handleAuthError, clearAuthData, logout } from '../utils/authUtils';
import Loading from '../Components/Loading';

function EmployeeProfile() {
  const [profile, setProfile] = useState(null);
  const [userData, setUserData] = useState(null);
  const [stats, setStats] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [deleteJobId, setDeleteJobId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [jobFilter, setJobFilter] = useState('all'); // 'all', 'active', 'open', 'closed', 'filled'
  // Editable fields
  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('');
  const [location, setLocation] = useState('');
  const [skills, setSkills] = useState([]);
  const [locationPref, setLocationPref] = useState('Remote');
  
  // Job editing state
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [jobSkills, setJobSkills] = useState([]);
  const [jobExperience, setJobExperience] = useState('');
  const [jobBudget, setJobBudget] = useState('');
  const [jobLocation, setJobLocation] = useState('Remote');
  const [jobStatus, setJobStatus] = useState('Open');
  const [companyLogo, setCompanyLogo] = useState('https://via.placeholder.com/80x80.png?text=Logo');
  const [refreshingStats, setRefreshingStats] = useState(false);
  // Filter jobs based on status
  const getFilteredJobs = () => {
    switch (jobFilter) {
      case 'active':
        return jobs.filter(job => job.status === 'Open' || job.status === 'Closed');
      case 'open':
        return jobs.filter(job => job.status === 'Open');
      case 'closed':
        return jobs.filter(job => job.status === 'Closed');
      case 'filled':
        return jobs.filter(job => job.status === 'Filled');
      default:
        return jobs;
    }
  };

  // Get job count by status
  const getJobCount = (status) => {
    if (status === 'active') {
      return jobs.filter(job => job.status === 'Open' || job.status === 'Closed').length;
    }
    return jobs.filter(job => job.status === status).length;
  };

  // Fetch Employer Profile and Jobs
  useEffect(() => {
    const fetchProfileAndJobs = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Validate token first
        const token = validateAndGetToken();
        
        console.log('Fetching profile and jobs with token:', token.substring(0, 20) + '...');
        
        // Profile
        const profileRes = await fetch('http://localhost:3000/api/v1/employers/profile', {
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        console.log('Profile response status:', profileRes.status);
        
        if (!profileRes.ok) {
          const errorText = await profileRes.text();
          console.error('Profile fetch error:', errorText);
          
          // Check if it's a JWT error
          if (profileRes.status === 401 || errorText.includes('jwt') || errorText.includes('JsonWebTokenError')) {
            handleAuthErrorWithMessage(new Error('Authentication failed. Please log in again.'));
            return;
          }
          
          // If profile doesn't exist, try to create one
          if (profileRes.status === 404) {
            console.log('No employer profile found, creating one...');
            const createProfileRes = await fetch('http://localhost:3000/api/v1/employers/profile', {
              method: 'POST',
              headers: { 
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                industry: 'Other',
                hiringPreferences: {
                  skills: [],
                  locationPreference: 'Remote'
                }
              })
            });
            
            if (createProfileRes.ok) {
              console.log('Employer profile created successfully');
              // Retry fetching the profile
              const retryProfileRes = await fetch('http://localhost:3000/api/v1/employers/profile', {
                headers: { 
                  'Authorization': `Bearer ${token}`,
                  'Content-Type': 'application/json'
                }
              });
              
              if (retryProfileRes.ok) {
                const profileData = await retryProfileRes.json();
                console.log('Profile data after creation:', profileData);
                setStats(profileData.data.stats);
              } else {
                throw new Error('Failed to fetch profile after creation');
              }
            } else {
              const createErrorText = await createProfileRes.text();
              console.error('Profile creation error:', createErrorText);
              throw new Error(`Failed to create employer profile: ${createProfileRes.status} ${createErrorText}`);
            }
          } else {
            throw new Error(`Failed to fetch profile: ${profileRes.status} ${errorText}`);
          }
        } else {
          const profileData = await profileRes.json();
          console.log('Profile data:', profileData);
          setStats(profileData.data.stats);
        }
        
        // Employer details (from user)
        const userRes = await fetch('http://localhost:3000/api/v1/users/me', {
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        console.log('User response status:', userRes.status);
        
        if (!userRes.ok) {
          const errorText = await userRes.text();
          console.error('User fetch error:', errorText);
          
          // Check if it's a JWT error
          if (userRes.status === 401 || errorText.includes('jwt') || errorText.includes('JsonWebTokenError')) {
            handleAuthErrorWithMessage(new Error('Authentication failed. Please log in again.'));
            return;
          }
          
          throw new Error(`Failed to fetch user: ${userRes.status} ${errorText}`);
        }
        
        const userDataResponse = await userRes.json();
        console.log('User data response:', userDataResponse);
        setUserData(userDataResponse.data.currentUser);
        
        // Set profile data correctly - company name is fullName from user, location from user
        setProfile({
          companyName: userDataResponse.data.currentUser.fullName,
          location: userDataResponse.data.currentUser.location,
          ...userDataResponse.data.currentUser.employerProfile
        });
        
        console.log('User data loaded:', userDataResponse.data.currentUser);
        console.log('Employer profile:', userDataResponse.data.currentUser.employerProfile);
        console.log('Company name (fullName):', userDataResponse.data.currentUser.fullName);
        console.log('Location:', userDataResponse.data.currentUser.location);
        
        setCompanyName(userDataResponse.data.currentUser.fullName || '');
        setCompanyLogo(userDataResponse.data.currentUser.companyLogo || 'https://via.placeholder.com/80x80.png?text=Logo');
        setIndustry(userDataResponse.data.currentUser.employerProfile?.industry || '');
        setLocation(userDataResponse.data.currentUser.location || '');
        setSkills(userDataResponse.data.currentUser.employerProfile?.hiringPreferences?.skills || []);
        setLocationPref(userDataResponse.data.currentUser.employerProfile?.hiringPreferences?.locationPreference || 'Remote');
        
        // Jobs
        console.log('Fetching jobs...');
        const jobsRes = await fetch('http://localhost:3000/api/v1/employers/jobs', {
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        console.log('Jobs response status:', jobsRes.status);
        
        if (!jobsRes.ok) {
          const errorText = await jobsRes.text();
          console.error('Jobs fetch error:', errorText);
          
          // Check if it's a JWT error
          if (jobsRes.status === 401 || errorText.includes('jwt') || errorText.includes('JsonWebTokenError')) {
            handleAuthErrorWithMessage(new Error('Authentication failed. Please log in again.'));
            return;
          }
          
          throw new Error(`Failed to fetch jobs: ${jobsRes.status} ${errorText}`);
        }
        
        const jobsData = await jobsRes.json();
        console.log('jobsData:', jobsData);
        
        // The jobs are in jobsData.data.data (factory pattern structure)
        let jobsArr = [];
        if (jobsData.data && jobsData.data.data && Array.isArray(jobsData.data.data)) {
          jobsArr = jobsData.data.data;
        } else if (Array.isArray(jobsData.data)) {
          jobsArr = jobsData.data;
        } else if (jobsData.data && Array.isArray(jobsData.data.docs)) {
          jobsArr = jobsData.data.docs;
        } else if (jobsData.data && typeof jobsData.data === 'object') {
          jobsArr = [jobsData.data];
        }
        console.log('jobsArr:', jobsArr);
        setJobs(jobsArr);
        
        // Log detailed job data from database
        jobsArr.forEach((job, index) => {
          console.log(`Job ${index + 1} from database:`, {
            id: job._id,
            title: job.title,
            description: job.description,
            requiredSkills: job.requiredSkills,
            experience: job.experience,
            budget: job.budget,
            location: job.location,
            status: job.status,
            employerId: job.employerId,
            matchedTalents: job.matchedTalents,
            createdAt: job.createdAt,
            updatedAt: job.updatedAt
          });
        });
      } catch (err) {
        console.error('Error in fetchProfileAndJobs:', err);
        
        // Check if it's an authentication error
        if (err.message.includes('token') || err.message.includes('jwt') || err.message.includes('Authentication')) {
          handleAuthErrorWithMessage(err);
          return;
        }
        
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProfileAndJobs();
  }, []);

  // Reset form data when canceling edit
  const handleCancelEdit = () => {
    setIsEditing(false);
    // Reset form to original values
    setCompanyName(profile?.companyName || '');
    setIndustry(profile?.industry || '');
    setLocation(profile?.location || '');
    setSkills(profile?.hiringPreferences?.skills || []);
    setLocationPref(profile?.hiringPreferences?.locationPreference || 'Remote');
  };

  // Handle Profile Update
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      
      // Validate token first
      const token = validateAndGetToken();
      
      // Update employer profile
      const updatedEmployerData = {
        industry,
        hiringPreferences: {
          skills,
          locationPreference: locationPref
        }
      };
      
      const employerRes = await fetch('http://localhost:3000/api/v1/employers/profile', {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedEmployerData)
      });
      
      console.log('Employer update response status:', employerRes.status);
      console.log('Employer update response ok:', employerRes.ok);
      
      if (!employerRes.ok) {
        const errorData = await employerRes.text();
        console.log('Employer update error response:', errorData);
        
        // Check if it's a JWT error
        if (employerRes.status === 401 || errorData.includes('jwt') || errorData.includes('JsonWebTokenError')) {
          handleAuthErrorWithMessage(new Error('Authentication failed. Please log in again.'));
          return;
        }
        
        throw new Error(`Failed to update employer profile: ${employerRes.status} ${errorData}`);
      }
      
      // Update user location and company name
      const updatedUserData = {
        location,
        fullName: companyName,
        companyLogo: companyLogo
      };
      
      const userRes = await fetch('http://localhost:3000/api/v1/users/updateMe', {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedUserData)
      });
      
      if (!userRes.ok) {
        const errorData = await userRes.text();
        
        // Check if it's a JWT error
        if (userRes.status === 401 || errorData.includes('jwt') || errorData.includes('JsonWebTokenError')) {
          handleAuthErrorWithMessage(new Error('Authentication failed. Please log in again.'));
          return;
        }
        
        throw new Error('Failed to update user location');
      }
      
      setIsEditing(false);
      // Refetch profile
      window.location.reload();
    } catch (err) {
      // Check if it's an authentication error
      if (err.message.includes('token') || err.message.includes('jwt') || err.message.includes('Authentication')) {
        handleAuthErrorWithMessage(err);
        return;
      }
      
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle Job Edit
  const handleEditJob = (job) => {
    console.log('Editing job data:', {
      id: job._id,
      title: job.title,
      description: job.description,
      requiredSkills: job.requiredSkills,
      experience: job.experience,
      budget: job.budget,
      location: job.location,
      status: job.status,
      employerId: job.employerId
    });
    
    setEditingJob(job);
    setJobTitle(job.title || '');
    setJobDescription(job.description || '');
    setJobSkills(job.requiredSkills || []);
    setJobExperience(job.experience || '');
    setJobBudget(job.budget || '');
    setJobLocation(job.location || 'Remote');
    setJobStatus(job.status || 'Open');
  };

  // Handle Job Update
  const handleUpdateJob = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      
      // Validate token first
      const token = validateAndGetToken();
      
      const updatedJobData = {
        title: jobTitle,
        description: jobDescription,
        requiredSkills: jobSkills,
        experience: Number(jobExperience),
        budget: Number(jobBudget),
        location: jobLocation,
        status: jobStatus
      };
      
      console.log('Updating job with data:', updatedJobData);
      console.log('Job ID:', editingJob._id);
      console.log('Request URL:', `http://localhost:3000/api/v1/jobs/${editingJob._id}`);
      
      const res = await fetch(`http://localhost:3000/api/v1/jobs/${editingJob._id}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedJobData)
      });
      
      console.log('Response status:', res.status);
      console.log('Response ok:', res.ok);
      
      if (!res.ok) {
        const errorData = await res.text();
        console.log('Error response:', errorData);
        
        // Check if it's a JWT error
        if (res.status === 401 || errorData.includes('jwt') || errorData.includes('JsonWebTokenError')) {
          handleAuthErrorWithMessage(new Error('Authentication failed. Please log in again.'));
          return;
        }
        
        throw new Error(`Failed to update job: ${res.status} ${errorData}`);
      }
      
      setEditingJob(null);
      // Refetch jobs
      window.location.reload();
    } catch (err) {
      // Check if it's an authentication error
      if (err.message.includes('token') || err.message.includes('jwt') || err.message.includes('Authentication')) {
        handleAuthErrorWithMessage(err);
        return;
      }
      
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Cancel Job Edit
  const handleCancelJobEdit = () => {
    setEditingJob(null);
    setJobTitle('');
    setJobDescription('');
    setJobSkills([]);
    setJobExperience('');
    setJobBudget('');
    setJobLocation('Remote');
    setJobStatus('Open');
  };

  // Handle Job Delete
  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job?')) {
      return;
    }
    
    try {
      setLoading(true);
      setError(null);
      
      // Validate token first
      const token = validateAndGetToken();
      
      const res = await fetch(`http://localhost:3000/api/v1/jobs/${jobId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!res.ok) {
        const errorData = await res.text();
        
        // Check if it's a JWT error
        if (res.status === 401 || errorData.includes('jwt') || errorData.includes('JsonWebTokenError')) {
          handleAuthErrorWithMessage(new Error('Authentication failed. Please log in again.'));
          return;
        }
        
        throw new Error('Failed to delete job');
      }
      
      // Refetch jobs
      window.location.reload();
    } catch (err) {
      // Check if it's an authentication error
      if (err.message.includes('token') || err.message.includes('jwt') || err.message.includes('Authentication')) {
        handleAuthErrorWithMessage(err);
        return;
      }
      
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Confirm Delete Job
  const confirmDeleteJob = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Validate token first
      const token = validateAndGetToken();
      
      const res = await fetch(`http://localhost:3000/api/v1/jobs/${deleteJobId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!res.ok) {
        const errorData = await res.text();
        
        // Check if it's a JWT error
        if (res.status === 401 || errorData.includes('jwt') || errorData.includes('JsonWebTokenError')) {
          handleAuthErrorWithMessage(new Error('Authentication failed. Please log in again.'));
          return;
        }
        
        throw new Error('Failed to delete job');
      }
      
      setShowDeleteModal(false);
      setDeleteJobId(null);
      // Refetch jobs
      window.location.reload();
    } catch (err) {
      // Check if it's an authentication error
      if (err.message.includes('token') || err.message.includes('jwt') || err.message.includes('Authentication')) {
        handleAuthErrorWithMessage(err);
        return;
      }
      
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Cancel Delete
  const cancelDelete = () => {
    setShowDeleteModal(false);
    setDeleteJobId(null);
  };

  // Fetch Employer Stats Only
  const fetchStats = async () => {
    try {
      setRefreshingStats(true);
      setError(null);
      
      // Validate token first
      const token = validateAndGetToken();
      
      const profileRes = await fetch('http://localhost:3000/api/v1/employers/profile', {
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!profileRes.ok) {
        const errorData = await profileRes.text();
        
        // Check if it's a JWT error
        if (profileRes.status === 401 || errorData.includes('jwt') || errorData.includes('JsonWebTokenError')) {
          handleAuthErrorWithMessage(new Error('Authentication failed. Please log in again.'));
          return;
        }
        
        throw new Error('Failed to fetch profile stats');
      }
      
      const profileData = await profileRes.json();
      setStats(profileData.data.stats);
    } catch (err) {
      // Check if it's an authentication error
      if (err.message.includes('token') || err.message.includes('jwt') || err.message.includes('Authentication')) {
        handleAuthErrorWithMessage(err);
        return;
      }
      
      setError(err.message);
    } finally {
      setRefreshingStats(false);
    }
  };

  if (loading) {
    return <Loading />;
  }
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="max-w-md w-full mx-4 text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <div className="text-red-600 text-4xl mb-4">⚠️</div>
            <h3 className="text-lg font-semibold text-red-800 mb-2">
              {error.includes('session has expired') ? 'Session Expired' : 'Setup Required'}
            </h3>
            <p className="text-red-700 mb-4">{error}</p>
            
            {error.includes('session has expired') ? (
              <div className="space-y-3">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <p className="text-blue-800 text-sm">
                    You will be redirected to the login page automatically, or you can click the button below.
                  </p>
                </div>
                <button
                  onClick={logout}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                >
                  Go to Login
                </button>
              </div>
            ) : (
              <>
                {error.includes('employer profile') && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <p className="text-blue-800 text-sm">
                      It looks like your employer profile needs to be set up. The system will attempt to create one automatically, or you can try refreshing the page.
                    </p>
                  </div>
                )}
                <div className="space-y-2">
                  <button
                    onClick={() => window.location.reload()}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition mr-2"
                  >
                    Refresh Page
                  </button>
                  <button
                    onClick={logout}
                    className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
                  >
                    Logout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="w-full px-8 pt-6">
        <input
          type="text"
          placeholder="Search jobs, talents..."
          className="w-full max-w-2xl rounded-full border border-gray-200 px-6 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-[#FAFAFA]"
        />
      </div>
      <div className="flex flex-1 gap-6 px-8 py-6">
        {/* Left Side: Profile & Stats */}
        <div className="w-full md:w-[350px] flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4 flex flex-col items-center">
            {/* Company Logo */}
            <div className="relative w-20 h-20 mb-2 flex items-center justify-center">
              <div className="absolute inset-0 border-8 rounded-full" style={{
                borderTop: '8px solid #0033A1',
                borderLeft: '8px solid white',
                borderRight: '8px solid #0033A1',
                borderBottom: '8px solid white',
                boxSizing: 'border-box',
              }} />
              <img
                src={companyLogo}
                alt="Company Logo"
                className="relative w-16 h-16 rounded-full object-cover z-10"
              />
            </div>
            <div className="font-semibold text-lg text-gray-800 mt-2">
              {userData?.fullName || profile?.companyName || companyName || 'Company Name'}
            </div>
            <div className="text-xs text-gray-500 text-center mb-3">{industry || 'Industry'}</div>
            <div className="text-xs text-gray-500 text-center mb-3">{location || 'Location'}</div>
            {/* Edit Profile */}
            {!isEditing ? (
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-blue-500 text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-blue-600 transition"
                >
                  Edit Profile
                </button>
                <button
                  onClick={logout}
                  className="bg-gray-500 text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-gray-600 transition"
                  title="Logout"
                >
                  Logout
                </button>
              </div>
            ) : (
              <form onSubmit={handleUpdateProfile} className="w-full mt-4 space-y-3">
                <div>
                  <label htmlFor="companyLogo" className="block text-sm font-medium text-gray-700">Company Logo</label>
                  <div className="mt-1 flex items-center space-x-4">
                    <img
                      src={companyLogo}
                      alt="Current Logo"
                      className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
                    />
                    <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded text-xs font-medium transition">
                      Upload Image
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = (e) => setCompanyLogo(e.target.result);
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    Upload a square image for best results.
                  </p>
                </div>
                <div>
                  <label htmlFor="companyName" className="block text-sm font-medium text-gray-700">Company Name</label>
                  <input
                    type="text"
                    id="companyName"
                    value={companyName}
                    onChange={e => setCompanyName(e.target.value)}
                    placeholder="Enter your company name"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="industry" className="block text-sm font-medium text-gray-700">Industry</label>
                  <input
                    type="text"
                    id="industry"
                    value={industry}
                    onChange={e => setIndustry(e.target.value)}
                    placeholder="e.g., Technology, Healthcare, Finance"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
                  <select
                    id="location"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  >
                    <option value="">Select location</option>
                    <option value="Somalia">Somalia</option>
                    <option value="Kenya">Kenya</option>
                    <option value="Global">Global</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="skills" className="block text-sm font-medium text-gray-700">Preferred Skills (comma-separated)</label>
                  <input
                    type="text"
                    id="skills"
                    value={skills.join(', ')}
                    onChange={e => setSkills(e.target.value.split(',').map(s => s.trim()).filter(s => s))}
                    placeholder="e.g., JavaScript, React, Node.js"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="locationPref" className="block text-sm font-medium text-gray-700">Location Preference</label>
                  <select
                    id="locationPref"
                    value={locationPref}
                    onChange={e => setLocationPref(e.target.value)}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  >
                    <option value="Remote">Remote</option>
                    <option value="Somalia">Somalia</option>
                    <option value="Kenya">Kenya</option>
                  </select>
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={handleCancelEdit}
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
          {/* Stats */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-0 mb-6 w-full max-w-xs mx-auto overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-400 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BsBriefcase className="w-6 h-6 text-white" />
                <span className="text-white font-bold text-lg tracking-wide">Company Stats</span>
              </div>
              <button
                onClick={fetchStats}
                className="ml-2 px-2 py-1 text-xs bg-white/20 text-white rounded hover:bg-white/30 transition flex items-center gap-1"
                disabled={refreshingStats}
                title="Refresh stats from database"
              >
                <svg className={`w-4 h-4 ${refreshingStats ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582M20 20v-5h-.581M5.635 19.364A9 9 0 104.582 9.582" /></svg>
                {refreshingStats ? 'Refreshing' : 'Refresh'}
              </button>
            </div>
            {/* Stats Body */}
            <div className="px-6 py-6 bg-gradient-to-b from-blue-50 to-white flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-3 rounded-full flex items-center justify-center">
                  <BsBriefcase className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500">Total Jobs</span>
                  <span className="text-2xl font-bold text-blue-700">{stats?.totalJobs ?? 0}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-3 rounded-full flex items-center justify-center">
                  <BsLightningCharge className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500">Open Jobs</span>
                  <span className="text-2xl font-bold text-green-700">{stats?.activeJobs ?? 0}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-yellow-100 p-3 rounded-full flex items-center justify-center">
                  <BsClockHistory className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500">Avg. Time to Hire</span>
                  <span className="text-2xl font-bold text-yellow-700">{typeof stats?.avgTimeToHire === 'number' && !isNaN(stats.avgTimeToHire) ? `${stats.avgTimeToHire.toFixed(1)} days` : 'N/A'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Right Side: Jobs List */}
        <div className="flex-1">
          <div className="bg-[#0033A1] rounded-xl text-white px-8 py-6 mb-6 relative overflow-hidden">
            <div className="font-semibold text-sm mb-2">EMPLOYER DASHBOARD</div>
            <div className="text-2xl md:text-3xl font-bold leading-tight">🚀 Welcome, {profile?.companyName || 'Company'}!</div>
            <div className="absolute right-8 top-8 opacity-20 text-7xl select-none">✦✦✦</div>
          </div>
          <div className="mb-2 mt-6">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-[#0033A1] font-semibold text-base">Your Job Posts</div>
                <div className="text-xs text-gray-500">All jobs you have posted.</div>
              </div>
              <button
                onClick={() => window.location.href = '/postjob'}
                className="bg-[#0033A1] text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-[#0033A1]/90 transition flex items-center gap-2"
              >
                <span>+</span>
                Post Job
              </button>
            </div>
          </div>
          
          {/* Job Filter Tabs */}
          <div className="mb-6">
            <div className="flex gap-2 overflow-x-auto pb-2">
              <button
                onClick={() => setJobFilter('all')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition whitespace-nowrap ${
                  jobFilter === 'all' 
                    ? 'bg-[#0033A1] text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                All Jobs ({jobs.length})
              </button>
              <button
                onClick={() => setJobFilter('active')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition whitespace-nowrap ${
                  jobFilter === 'active' 
                    ? 'bg-[#0033A1] text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Active ({getJobCount('active')})
              </button>
              <button
                onClick={() => setJobFilter('open')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition whitespace-nowrap ${
                  jobFilter === 'open' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Open ({getJobCount('Open')})
              </button>
              <button
                onClick={() => setJobFilter('closed')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition whitespace-nowrap ${
                  jobFilter === 'closed' 
                    ? 'bg-red-500 text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Closed ({getJobCount('Closed')})
              </button>
              <button
                onClick={() => setJobFilter('filled')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition whitespace-nowrap ${
                  jobFilter === 'filled' 
                    ? 'bg-yellow-500 text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Filled ({getJobCount('Filled')})
              </button>
            </div>
          </div>
          
          {getFilteredJobs().length === 0 ? (
            <div className="text-gray-500 mt-4 text-center py-8">
              {jobFilter === 'all' ? 'No jobs posted yet.' : 
               jobFilter === 'active' ? 'No active jobs found.' :
               jobFilter === 'open' ? 'No open jobs found.' :
               jobFilter === 'closed' ? 'No closed jobs found.' :
               'No filled jobs found.'}
            </div>
          ) : (
            getFilteredJobs().map((job) => (
              <div key={job._id} className="bg-white border border-[#E5E7EB] rounded-xl px-6 py-5 mb-4 flex flex-col md:flex-row md:items-center justify-between shadow-sm">
                {editingJob && editingJob._id === job._id ? (
                  // Edit Form
                  <form onSubmit={handleUpdateJob} className="w-full space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Job Title</label>
                        <input
                          type="text"
                          value={jobTitle}
                          onChange={e => setJobTitle(e.target.value)}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Status</label>
                        <select
                          value={jobStatus}
                          onChange={e => setJobStatus(e.target.value)}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        >
                          <option value="Open">Open</option>
                          <option value="Closed">Closed</option>
                          <option value="Filled">Filled</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Description</label>
                      <textarea
                        value={jobDescription}
                        onChange={e => setJobDescription(e.target.value)}
                        rows="3"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Skills (comma-separated)</label>
                        <input
                          type="text"
                          value={jobSkills.join(', ')}
                          onChange={e => setJobSkills(e.target.value.split(',').map(s => s.trim()).filter(s => s))}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Experience (years)</label>
                        <input
                          type="number"
                          value={jobExperience}
                          onChange={e => setJobExperience(e.target.value)}
                          min="0"
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Budget ($)</label>
                        <input
                          type="number"
                          value={jobBudget}
                          onChange={e => setJobBudget(e.target.value)}
                          min="0"
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Location</label>
                        <select
                          value={jobLocation}
                          onChange={e => setJobLocation(e.target.value)}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        >
                          <option value="Remote">Remote</option>
                          <option value="Somalia">Somalia</option>
                          <option value="Kenya">Kenya</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={handleCancelJobEdit}
                        className="bg-gray-300 text-gray-800 rounded-lg px-4 py-2 text-sm font-semibold hover:bg-gray-400 transition"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-[#0033A1] text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-[#0033A1]/90 transition"
                        disabled={loading}
                      >
                        {loading ? 'Updating...' : 'Update Job'}
                      </button>
                    </div>
                  </form>
                ) : (
                  // Job Display
                  <>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                          job.status === 'Open' ? 'bg-green-100 text-green-600' : 
                          job.status === 'Closed' ? 'bg-red-100 text-red-600' : 
                          'bg-yellow-100 text-yellow-600'
                        }`}>
                          {job.status}
                        </span>
                      </div>
                      <div className="text-xl font-bold text-[#0033A1] mb-2">{job.title}</div>
                      <div className="text-sm text-gray-600 mb-2">{job.description}</div>
                      <div className="flex flex-wrap gap-2 text-xs mb-2">
                        <span className="bg-[#F7F8FA] rounded-full px-3 py-1">{job.location}</span>
                        <span className="bg-[#F7F8FA] rounded-full px-3 py-1">{job.experience} Years Exp</span>
                        <span className="bg-[#F7F8FA] rounded-full px-3 py-1">Budget: ${job.budget}</span>
                      </div>
                      {job.requiredSkills && job.requiredSkills.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {job.requiredSkills.map((skill, index) => (
                            <span key={index} className="bg-blue-100 text-blue-600 rounded-full px-2 py-0.5 text-xs">
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col items-end mt-4 md:mt-0">
                      <div className="text-[#0033A1] text-2xl font-bold">
                        {job.status === 'Open' ? '🟢' : job.status === 'Closed' ? '🔴' : '🟡'}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        Posted: {new Date(job.createdAt).toLocaleDateString()}
                      </div>
                      {job.matchedTalents && job.matchedTalents.length > 0 && (
                        <div className="text-xs text-gray-500 mt-1">
                          {job.matchedTalents.length} applicants
                        </div>
                      )}
                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={() => handleEditJob(job)}
                          className="bg-blue-500 text-white rounded-lg p-2 text-xs font-semibold hover:bg-blue-600 transition"
                          title="Edit Job"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => {
                            setDeleteJobId(job._id);
                            setShowDeleteModal(true);
                          }}
                          className="bg-red-500 text-white rounded-lg p-2 text-xs font-semibold hover:bg-red-600 transition"
                          title="Delete Job"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      </div>
      
      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-red-100 rounded-full p-4">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
            </div>
            
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Job Post</h3>
              <p className="text-gray-600">
                Are you sure you want to delete this job post? This action cannot be undone.
              </p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={cancelDelete}
                className="flex-1 bg-gray-200 text-gray-800 rounded-lg px-4 py-3 font-semibold hover:bg-gray-300 transition"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteJob}
                className="flex-1 bg-red-500 text-white rounded-lg px-4 py-3 font-semibold hover:bg-red-600 transition flex items-center justify-center gap-2"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Deleting...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete Job
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EmployeeProfile; 