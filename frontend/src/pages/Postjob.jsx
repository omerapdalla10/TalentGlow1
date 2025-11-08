import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import imgLogo from '../assets/Logo.png';
import Select from 'react-select';
import { UserContext } from '../context/UserContext';

const skillsList = [
  { value: 'React', label: 'React' },
  { value: 'Node.js', label: 'Node.js' },
  { value: 'UI/UX Design', label: 'UI/UX Design' },
  { value: 'JavaScript', label: 'JavaScript' },
  { value: 'Python', label: 'Python' },
  { value: 'Project Management', label: 'Project Management' },
  { value: 'Other', label: 'Other' }
];

// Skeleton Loader Component
function PostJobSkeleton() {
  return (
    <div className="animate-pulse">
      {/* Header Skeleton */}
      <div className="pt-10 pb-2 px-8 text-center">
        <div className="h-8 w-1/2 mx-auto bg-gray-200 rounded mb-2" />
        <div className="h-4 w-1/3 mx-auto bg-gray-100 rounded" />
      </div>
      <div className="px-8 pb-8 pt-2">
        {[...Array(7)].map((_, idx) => (
          <div key={idx} className="mb-6">
            <div className="h-4 w-32 bg-gray-200 rounded mb-2" />
            <div className="h-12 w-full bg-gray-100 rounded" />
          </div>
        ))}
        {/* Button Skeleton */}
        <div className="h-12 w-full bg-gray-300 rounded mt-2" />
      </div>
    </div>
  );
}

function Postjob() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    requiredSkills: [], // will hold array of {value, label}
    customSkill: '',
    budget: '',
    location: '',
    experience: '',
    employmentType: 'Full-time', // default employment type
    status: 'Open' // default status
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useContext(UserContext);
  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (user) {
        try {
          const token = localStorage.getItem('jwtToken');
          const response = await fetch('http://localhost:3000/api/v1/users/me', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (response.ok) {
            const data = await response.json();
            setProfileData(data.data.currentUser);
          }
        } catch (err) {
          // Ignore error, fallback to user context
        }
      }
    };
    fetchProfile();
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setError('');
    setIsSubmitting(true);
    
    try {
      // Prepare job data with proper validation
      const skillsToSend = [
        ...formData.requiredSkills.filter(opt => opt.value !== 'Other').map(opt => opt.value),
        ...(formData.requiredSkills.some(opt => opt.value === 'Other') && formData.customSkill ? [formData.customSkill] : [])
      ];
      const jobData = {
        title: formData.title,
        description: formData.description,
        requiredSkills: skillsToSend,
        location: formData.location || 'Remote', // Default to Remote if empty
        employmentType: formData.employmentType,
        status: formData.status
      };

      // Only add budget if it's a valid number
      if (formData.budget && !isNaN(parseFloat(formData.budget))) {
        jobData.budget = parseFloat(formData.budget);
      }

      // Only add experience if it's a valid number
      if (formData.experience && !isNaN(parseInt(formData.experience))) {
        jobData.experience = parseInt(formData.experience);
      }

      const response = await fetch('http://localhost:3000/api/v1/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('jwtToken')}`
        },
        body: JSON.stringify(jobData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create job');
      }

      const data = await response.json();
      console.log('Job created:', data);
      
      // Redirect to match talent page after successful submission
      navigate('/EmplyeProfile');
      
    } catch (error) {
      console.error('Error creating job:', error);
      setError(error.message || 'Failed to create job. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className='flex justify-around pt-5 items-center bg-gradient-to-t from-[#0033A1]/10 to-[#0033A1]/10'>
        <div>
          <Link to="/Home"><img className='w-[100px]' src={imgLogo} alt="OIM ONU Migration Logo" /></Link>
        </div>
        <div >
          <ul className='flex text-lg gap-7 mt-3 text-gray-700'>
            <Link to="/Home"><li className=''>Home</li></Link>
            <Link to="/Pricing"><li className=''>Pricing</li></Link>
            <Link to="/About"><li className=''>About</li></Link>
            <Link to="/Contact"><li className=''>Contact</li></Link>
          </ul>
        </div>
        <div>
          {user ? (
            <div className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-100 transition cursor-pointer">
              <div className="w-12 h-12 rounded-full border-2 border-orange-400 flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold text-xl">
                {(profileData?.fullName || user.name || "U").charAt(0).toUpperCase()}
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-gray-900 text-base">
                  {profileData?.fullName || user.name || "User"}
                </span>
                <span className="text-xs text-gray-500 capitalize">
                  {(profileData?.role || user.role || "").toLowerCase()}
                </span>
              </div>
              <svg className="w-5 h-5 text-gray-400 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          ) : (
            <>
              <button onClick={() => navigate('/login')} className='bg-[#0033A1] hover:bg-[#0033A1]/90 transition duration-200 px-8 py-2 text-base text-white rounded-lg '>Login</button>
              <button onClick={() => navigate('/Hire')} className='bg-[#B3FE4A] hover:bg-[#B3FE4A]/90 transition duration-200 px-8 text-black py-2 text-base ml-3 rounded-lg ' >Register</button>
            </>
          )}
        </div>
      </div>

      <div className="min-h-screen pt-20 pb-20 flex items-center justify-center bg-gradient-to-b from-[#0033A1]/10 to-white">
        <div className="bg-white rounded-3xl border border-[#0033A1]/30 shadow-md w-full max-w-2xl mx-4 px-2 md:px-0">
          {/* Header */}
          <div className="pt-10 pb-2 px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Post a New Job</h2>
            <p className="text-gray-700 text-sm">Detail your requirements and let us find the perfect talent for you.</p>
          </div>

          <div className="px-8 pb-8 pt-2">
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
                {error}
              </div>
            )}
            {isSubmitting ? <PostJobSkeleton /> : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                {/* Job Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                  <input 
                    type="text" 
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g., Senior Software Engineer" 
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900" 
                    required
                  />
                </div>

                {/* Location, Employment Type & Salary Range */}
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <select 
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900" 
                      required
                    >
                      <option value="">Select location</option>
                      <option value="Remote">Remote</option>
                      <option value="Somalia">Somalia</option>
                      <option value="Kenya">Kenya</option>
                    </select>
                  </div>
                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Employment Type</label>
                    <select 
                      name="employmentType"
                      value={formData.employmentType}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900" 
                      required
                    >
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                      <option value="Contract">Contract</option>
                      <option value="Freelance">Freelance</option>
                    </select>
                  </div>
                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Salary Range (Optional)</label>
                    <input 
                      type="number" 
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      placeholder="e.g., 50000" 
                      min="0"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900" 
                    />
                  </div>
                </div>

                {/* Required Skills */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Required Skills</label>
                  <Select
                    isMulti
                    options={skillsList}
                    value={formData.requiredSkills}
                    onChange={selected => {
                      setFormData(prev => ({
                        ...prev,
                        requiredSkills: selected || [],
                        customSkill: (selected || []).some(opt => opt.value === 'Other') ? prev.customSkill : ''
                      }));
                    }}
                    placeholder="e.g., React, Node.js, UI/UX Design"
                    className="mb-2"
                  />
                  {formData.requiredSkills.some(opt => opt.value === 'Other') && (
                    <input
                      type="text"
                      value={formData.customSkill}
                      onChange={e => setFormData(prev => ({ ...prev, customSkill: e.target.value }))}
                      placeholder="Enter your skill"
                      className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900"
                      required
                    />
                  )}
                </div>

                {/* Experience Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Experience (Years)</label>
                  <input 
                    type="number" 
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    min="0" 
                    placeholder="e.g., 3" 
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900" 
                  />
                </div>

                {/* Job Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Job Description</label>
                  <textarea 
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe the role, responsibilities, and qualifications..." 
                    rows={3} 
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900 resize-none" 
                    required
                  />
                </div>

                {/* Post Job Button */}
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-[#0033A1] text-white font-normal rounded-md py-3 mt-2 hover:bg-[#0033A1]/90 transition text-base disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Posting Job...' : 'Post Job & Find Matches'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Postjob;