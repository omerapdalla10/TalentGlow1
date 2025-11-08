import React, { useState, useEffect } from 'react';
import { BsBriefcase, BsLightningCharge, BsClockHistory } from 'react-icons/bs';
import { validateAndGetToken, handleAuthError, logout } from '../utils/authUtils';
import Loading from '../Components/Loading';
import { useToast } from '../hooks/use-toast';

const jobFilters = [
  { key: 'all', label: 'All Jobs' },
  { key: 'open', label: 'Open' },
  { key: 'closed', label: 'Closed' },
  { key: 'filled', label: 'Filled' }
];
const filterJobs = (jobs, filter) => {
  if (filter === 'active') return jobs.filter(j => ['Open', 'Closed'].includes(j.status));
  if (filter === 'all') return jobs;
  return jobs.filter(j => j.status === filter.charAt(0).toUpperCase() + filter.slice(1));
};
const getJobCount = (jobs, filter) => filterJobs(jobs, filter).length;

// Skeleton Loader Component
function EmployeeProfileSkeleton() {
  return (
    <div className="min-h-screen bg-white flex flex-col animate-pulse">
      {/* Search Bar Skeleton */}
      <div className="w-full px-8 pt-6">
        <div className="w-full max-w-2xl h-10 rounded-full bg-gray-200" />
      </div>
      <div className="flex flex-1 gap-6 px-8 py-6">
        {/* Left Side Skeleton */}
        <div className="w-full md:w-[350px] flex-shrink-0">
          {/* Profile Card Skeleton */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4 flex flex-col items-center">
            <div className="relative w-20 h-20 mb-2 flex items-center justify-center">
              <div className="absolute inset-0 border-8 rounded-full border-gray-200" />
              <div className="relative w-16 h-16 rounded-full bg-gray-200 z-10" />
            </div>
            <div className="h-4 w-32 bg-gray-200 rounded mt-2 mb-2" />
            <div className="h-3 w-24 bg-gray-100 rounded mb-2" />
            <div className="h-3 w-24 bg-gray-100 rounded mb-2" />
            <div className="flex gap-2 mt-4 w-full">
              <div className="h-8 w-1/2 bg-gray-200 rounded-lg" />
              <div className="h-8 w-1/2 bg-gray-200 rounded-lg" />
            </div>
          </div>
          {/* Stats Card Skeleton */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-0 mb-6 w-full max-w-xs mx-auto overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-blue-400 px-6 py-4 flex items-center justify-between">
              <div className="h-6 w-32 bg-blue-300 rounded" />
              <div className="h-6 w-16 bg-blue-300 rounded" />
            </div>
            <div className="px-6 py-6 bg-gradient-to-b from-blue-50 to-white flex flex-col gap-4">
              {[...Array(3)].map((_, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="bg-gray-200 p-3 rounded-full w-12 h-12" />
                  <div className="flex flex-col gap-2">
                    <div className="h-3 w-24 bg-gray-200 rounded" />
                    <div className="h-5 w-16 bg-gray-300 rounded" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Main Content Skeleton */}
        <div className="flex-1">
          {/* Banner Skeleton */}
          <div className="bg-gray-200 rounded-xl h-32 mb-6 w-full" />
          {/* Section Title Skeleton */}
          <div className="mb-2 mt-6 flex justify-between items-center">
            <div>
              <div className="h-4 w-40 bg-gray-200 rounded mb-1" />
              <div className="h-3 w-24 bg-gray-100 rounded" />
            </div>
            <div className="h-8 w-32 bg-gray-200 rounded-lg" />
          </div>
          {/* Filter Buttons Skeleton */}
          <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
            {[...Array(4)].map((_, idx) => (
              <div key={idx} className="h-8 w-24 bg-gray-100 rounded-lg" />
            ))}
          </div>
          {/* Job List Skeletons */}
          {[...Array(3)].map((_, idx) => (
            <div key={idx} className="bg-white border border-[#E5E7EB] rounded-xl px-6 py-5 mb-4 flex flex-col md:flex-row md:items-center justify-between shadow-sm">
              <div className="flex-1">
                <div className="h-4 w-24 bg-gray-200 rounded-full mb-2" />
                <div className="h-5 w-40 bg-gray-300 rounded mb-2" />
                <div className="h-3 w-64 bg-gray-100 rounded mb-2" />
                <div className="flex flex-wrap gap-2 mb-2">
                  {[...Array(4)].map((_, sIdx) => (
                    <span key={sIdx} className="bg-gray-200 rounded-full px-6 py-2 inline-block h-4 w-16" />
                  ))}
                </div>
                <div className="flex flex-wrap gap-1">
                  {[...Array(3)].map((_, sIdx) => (
                    <span key={sIdx} className="bg-blue-100 rounded-full px-2 py-0.5 inline-block h-4 w-12" />
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-end mt-4 md:mt-0">
                <div className="h-6 w-12 bg-gray-200 rounded mb-2" />
                <div className="h-3 w-16 bg-gray-100 rounded mb-2" />
                <div className="h-3 w-16 bg-gray-100 rounded mb-2" />
                <div className="flex gap-2 mt-2">
                  {[...Array(3)].map((_, bIdx) => (
                    <div key={bIdx} className="h-8 w-8 bg-gray-200 rounded-lg" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function EmployeeProfile() {
  const [state, setState] = useState({
    profile: null, userData: null, stats: null, jobs: [],
    loading: true, error: null, isEditing: false, editingJob: null,
    deleteJobId: null, showDeleteModal: false, jobFilter: 'all',
    form: { companyName: '', industry: '', location: '', skills: [], locationPref: 'Remote', companyLogo: '' },
    jobForm: { title: '', description: '', skills: [], experience: '', budget: '', location: 'Remote', status: 'Open' },
    refreshingStats: false
  });
  const { toast } = useToast();

  useEffect(() => {
    (async () => {
      try {
        const token = validateAndGetToken();
        const [profileRes, userRes, jobsRes] = await Promise.all([
          fetch('http://localhost:3000/api/v1/employers/profile', { headers: { 'Authorization': `Bearer ${token}` } }),
          fetch('http://localhost:3000/api/v1/users/me', { headers: { 'Authorization': `Bearer ${token}` } }),
          fetch('http://localhost:3000/api/v1/employers/jobs', { headers: { 'Authorization': `Bearer ${token}` } })
        ]);
        if (!profileRes.ok || !userRes.ok || !jobsRes.ok) throw new Error('Failed to fetch data');
        const profileData = await profileRes.json();
        const userData = await userRes.json();
        const jobsData = await jobsRes.json();
        setState(s => ({
          ...s,
          profile: userData.data.currentUser.employerProfile,
          userData: userData.data.currentUser,
          stats: profileData.data.stats,
          jobs: jobsData.data.data || [],
          form: {
            companyName: userData.data.currentUser.fullName || '',
            industry: userData.data.currentUser.employerProfile?.industry || '',
            location: userData.data.currentUser.location || '',
            skills: userData.data.currentUser.employerProfile?.hiringPreferences?.skills || [],
            locationPref: userData.data.currentUser.employerProfile?.hiringPreferences?.locationPreference || 'Remote',
            companyLogo: userData.data.currentUser.companyLogo || 'https://via.placeholder.com/80x80.png?text=Logo'
          },
          loading: false
        }));
      } catch (err) {
        setState(s => ({ ...s, error: err.message, loading: false }));
      }
    })();
  }, []);

  const handleEdit = () => setState(s => ({ ...s, isEditing: true }));
  const handleCancelEdit = () => setState(s => ({ ...s, isEditing: false }));
  const handleProfileChange = e => setState(s => ({
    ...s, form: { ...s.form, [e.target.name]: e.target.value }
  }));
  const handleSkillsChange = e => setState(s => ({
    ...s, form: { ...s.form, skills: e.target.value.split(',').map(s => s.trim()).filter(Boolean) }
  }));
  const handleUpdateProfile = async e => {
    e.preventDefault();
    setState(s => ({ ...s, loading: true }));
    try {
      const token = validateAndGetToken();
      await fetch('http://localhost:3000/api/v1/employers/profile', {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          industry: state.form.industry,
          hiringPreferences: { skills: state.form.skills, locationPreference: state.form.locationPref }
        })
      });
      await fetch('http://localhost:3000/api/v1/users/updateMe', {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location: state.form.location,
          fullName: state.form.companyName,
          companyLogo: state.form.companyLogo
        })
      });
      toast({ title: 'Profile Updated', description: 'Your profile was updated successfully!', variant: 'default' });
      setState(s => ({ ...s, isEditing: false, loading: false }));
    } catch (err) {
      setState(s => ({ ...s, error: err.message, loading: false }));
    }
  };
  const handleEditJob = job => setState(s => ({
    ...s,
    editingJob: job,
          jobForm: {
        title: job.title || '',
        description: job.description || '',
        skills: job.requiredSkills || [],
        experience: job.experience || '',
        budget: job.budget || '',
        location: job.location || 'Remote',
        employmentType: job.employmentType || 'Full-time',
        status: job.status || 'Open'
      }
  }));
  const handleJobFormChange = e => setState(s => ({
    ...s, jobForm: { ...s.jobForm, [e.target.name]: e.target.value }
  }));
  const handleJobSkillsChange = e => setState(s => ({
    ...s, jobForm: { ...s.jobForm, skills: e.target.value.split(',').map(s => s.trim()).filter(Boolean) }
  }));
  const handleUpdateJob = async e => {
    e.preventDefault();
    setState(s => ({ ...s, loading: true }));
    try {
      const token = validateAndGetToken();
      await fetch(`http://localhost:3000/api/v1/jobs/${state.editingJob._id}`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: state.jobForm.title,
          description: state.jobForm.description,
          requiredSkills: state.jobForm.skills,
          experience: Number(state.jobForm.experience),
          budget: Number(state.jobForm.budget),
          location: state.jobForm.location,
          employmentType: state.jobForm.employmentType,
          status: state.jobForm.status
        })
      });
      toast({ title: 'Job Updated', description: 'Job post updated successfully!', variant: 'default' });
      setState(s => ({ ...s, editingJob: null, loading: false }));
      // Optionally, refetch jobs here for live update
    } catch (err) {
      setState(s => ({ ...s, error: err.message, loading: false }));
    }
  };
  const handleDeleteJob = jobId => setState(s => ({ ...s, deleteJobId: jobId, showDeleteModal: true }));
  const confirmDeleteJob = async () => {
    setState(s => ({ ...s, loading: true }));
    try {
      const token = validateAndGetToken();
      await fetch(`http://localhost:3000/api/v1/jobs/${state.deleteJobId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' }
      });
      window.location.reload();
    } catch (err) {
      setState(s => ({ ...s, error: err.message, loading: false }));
    }
  };
  const cancelDelete = () => setState(s => ({ ...s, showDeleteModal: false, deleteJobId: null }));
  const fetchStats = async () => {
    setState(s => ({ ...s, refreshingStats: true }));
    try {
      const token = validateAndGetToken();
      const res = await fetch('http://localhost:3000/api/v1/employers/profile', { headers: { 'Authorization': `Bearer ${token}` } });
      if (!res.ok) throw new Error('Failed to fetch stats');
      const data = await res.json();
      setState(s => ({ ...s, stats: data.data.stats, refreshingStats: false }));
    } catch (err) {
      setState(s => ({ ...s, error: err.message, refreshingStats: false }));
    }
  };

  if (state.loading) return <EmployeeProfileSkeleton />;
  if (state.error) return <div>{state.error}</div>;
  const jobsToShow = filterJobs(state.jobs, state.jobFilter);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="w-full px-8 pt-6">
        <input type="text" placeholder="Search jobs, talents..." className="w-full max-w-2xl rounded-full border border-gray-200 px-6 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-[#FAFAFA]" />
      </div>
      <div className="flex flex-1 gap-6 px-8 py-6">
        <div className="w-full md:w-[350px] flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4 flex flex-col items-center">
            <div className="relative w-20 h-20 mb-2 flex items-center justify-center">
              <div className="absolute inset-0 border-8 rounded-full" style={{ borderTop: '8px solid #0033A1', borderLeft: '8px solid white', borderRight: '8px solid #0033A1', borderBottom: '8px solid white', boxSizing: 'border-box' }} />
              <img src={state.form.companyLogo} alt="Company Logo" className="relative w-16 h-16 rounded-full object-cover z-10" />
            </div>
            <div className="font-semibold text-lg text-gray-800 mt-2">{state.form.companyName || 'Company Name'}</div>
            <div className="text-xs text-gray-500 text-center mb-3">{state.form.industry || 'Industry'}</div>
            <div className="text-xs text-gray-500 text-center mb-3">{state.form.location || 'Location'}</div>
            {!state.isEditing ? (
              <div className="flex gap-2 mt-4">
                <button onClick={handleEdit} className="bg-blue-500 text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-blue-600 transition">Edit Profile</button>
                <button onClick={logout} className="bg-gray-500 text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-gray-600 transition" title="Logout">Logout</button>
              </div>
            ) : (
              <form onSubmit={handleUpdateProfile} className="w-full mt-4 space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Company Logo</label>
                  <div className="mt-1 flex items-center space-x-4">
                    <img src={state.form.companyLogo} alt="Current Logo" className="w-12 h-12 rounded-full object-cover border-2 border-gray-200" />
                    <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded text-xs font-medium transition">
                      Upload Image
                      <input type="file" accept="image/*" className="hidden" onChange={e => { const file = e.target.files[0]; if (file) { const reader = new FileReader(); reader.onload = e2 => setState(s => ({ ...s, form: { ...s.form, companyLogo: e2.target.result } })); reader.readAsDataURL(file); } }} />
                    </label>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">Upload a square image for best results.</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Company Name</label>
                  <input name="companyName" value={state.form.companyName} onChange={handleProfileChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Industry</label>
                  <input name="industry" value={state.form.industry} onChange={handleProfileChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Location</label>
                  <select name="location" value={state.form.location} onChange={handleProfileChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                    <option value="">Select location</option>
                    <option value="Somalia">Somalia</option>
                    <option value="Kenya">Kenya</option>
                    <option value="Global">Global</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Preferred Skills (comma-separated)</label>
                  <input name="skills" value={state.form.skills.join(', ')} onChange={handleSkillsChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Location Preference</label>
                  <select name="locationPref" value={state.form.locationPref} onChange={handleProfileChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                    <option value="Remote">Remote</option>
                    <option value="Somalia">Somalia</option>
                    <option value="Kenya">Kenya</option>
                  </select>
                </div>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={handleCancelEdit} className="bg-gray-300 text-gray-800 rounded-lg px-4 py-2 text-sm font-semibold hover:bg-gray-400 transition">Cancel</button>
                  <button type="submit" className="bg-[#0033A1] text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-[#0033A1]/90 transition" disabled={state.loading}>{state.loading ? 'Updating...' : 'Save Changes'}</button>
                </div>
              </form>
            )}
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-0 mb-6 w-full max-w-xs mx-auto overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-blue-400 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2"><BsBriefcase className="w-6 h-6 text-white" /><span className="text-white font-bold text-lg tracking-wide">Company Stats</span></div>
              <button onClick={fetchStats} className="ml-2 px-2 py-1 text-xs bg-white/20 text-white rounded hover:bg-white/30 transition flex items-center gap-1" disabled={state.refreshingStats} title="Refresh stats from database">
                <svg className={`w-4 h-4 ${state.refreshingStats ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582M20 20v-5h-.581M5.635 19.364A9 9 0 104.582 9.582" /></svg>
                {state.refreshingStats ? 'Refreshing' : 'Refresh'}
              </button>
            </div>
            <div className="px-6 py-6 bg-gradient-to-b from-blue-50 to-white flex flex-col gap-4">
              <div className="flex items-center gap-3"><div className="bg-blue-100 p-3 rounded-full flex items-center justify-center"><BsBriefcase className="w-6 h-6 text-blue-600" /></div><div className="flex flex-col"><span className="text-xs text-gray-500">Total Jobs</span><span className="text-2xl font-bold text-blue-700">{state.stats?.totalJobs ?? 0}</span></div></div>
              <div className="flex items-center gap-3"><div className="bg-green-100 p-3 rounded-full flex items-center justify-center"><BsLightningCharge className="w-6 h-6 text-green-600" /></div><div className="flex flex-col"><span className="text-xs text-gray-500">Open Jobs</span><span className="text-2xl font-bold text-green-700">{state.stats?.activeJobs ?? 0}</span></div></div>
              <div className="flex items-center gap-3"><div className="bg-yellow-100 p-3 rounded-full flex items-center justify-center"><BsClockHistory className="w-6 h-6 text-yellow-600" /></div><div className="flex flex-col"><span className="text-xs text-gray-500">Avg. Time to Hire</span><span className="text-2xl font-bold text-yellow-700">{typeof state.stats?.avgTimeToHire === 'number' && !isNaN(state.stats.avgTimeToHire) ? `${state.stats.avgTimeToHire.toFixed(1)} days` : 'N/A'}</span></div></div>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <div className="bg-[#0033A1] rounded-xl text-white px-8 py-6 mb-6 relative overflow-hidden">
            <div className="font-semibold text-sm mb-2">EMPLOYER DASHBOARD</div>
            <div className="text-2xl md:text-3xl font-bold leading-tight">🚀 Welcome, {state.form.companyName || 'Company'}!</div>
            <div className="absolute right-8 top-8 opacity-20 text-7xl select-none">✦✦✦</div>
          </div>
          <div className="mb-2 mt-6 flex justify-between items-center">
            <div>
              <div className="text-[#0033A1] font-semibold text-base">Your Job Posts</div>
              <div className="text-xs text-gray-500">All jobs you have posted.</div>
            </div>
            <button onClick={() => window.location.href = '/postjob'} className="bg-[#0033A1] text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-[#0033A1]/90 transition flex items-center gap-2"><span>+</span>Post Job</button>
          </div>
          <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
            {jobFilters.map(f => (
              <button key={f.key} onClick={() => setState(s => ({ ...s, jobFilter: f.key }))} className={`px-4 py-2 rounded-lg text-sm font-semibold transition whitespace-nowrap ${state.jobFilter === f.key ? (f.key === 'open' ? 'bg-green-500 text-white' : f.key === 'closed' ? 'bg-red-500 text-white' : f.key === 'filled' ? 'bg-yellow-500 text-white' : 'bg-[#0033A1] text-white') : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{f.label} ({getJobCount(state.jobs, f.key)})</button>
            ))}
          </div>
          {jobsToShow.length === 0 ? (
            <div className="text-gray-500 mt-4 text-center py-8">
              {state.jobFilter === 'all' ? 'No jobs posted yet.' : state.jobFilter === 'active' ? 'No active jobs found.' : state.jobFilter === 'open' ? 'No open jobs found.' : state.jobFilter === 'closed' ? 'No closed jobs found.' : 'No filled jobs found.'}
            </div>
          ) : (
            jobsToShow.map(job => (
              <div key={job._id} className="bg-white border border-[#E5E7EB] rounded-xl px-6 py-5 mb-4 flex flex-col md:flex-row md:items-center justify-between shadow-sm">
                {state.editingJob && state.editingJob._id === job._id ? (
                  <form onSubmit={handleUpdateJob} className="w-full space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div><label className="block text-sm font-medium text-gray-700">Job Title</label><input name="title" value={state.jobForm.title} onChange={handleJobFormChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" required /></div>
                      <div><label className="block text-sm font-medium text-gray-700">Status</label><select name="status" value={state.jobForm.status} onChange={handleJobFormChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"><option value="Open">Open</option><option value="Closed">Closed</option><option value="Filled">Filled</option></select></div>
                    </div>
                    <div><label className="block text-sm font-medium text-gray-700">Description</label><textarea name="description" value={state.jobForm.description} onChange={handleJobFormChange} rows="3" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" required /></div>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                      <div><label className="block text-sm font-medium text-gray-700">Skills (comma-separated)</label><input name="skills" value={state.jobForm.skills.join(', ')} onChange={handleJobSkillsChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" /></div>
                      <div><label className="block text-sm font-medium text-gray-700">Experience (years)</label><input name="experience" type="number" value={state.jobForm.experience} onChange={handleJobFormChange} min="0" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" required /></div>
                      <div><label className="block text-sm font-medium text-gray-700">Budget ($)</label><input name="budget" type="number" value={state.jobForm.budget} onChange={handleJobFormChange} min="0" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" required /></div>
                      <div><label className="block text-sm font-medium text-gray-700">Location</label><select name="location" value={state.jobForm.location} onChange={handleJobFormChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"><option value="Remote">Remote</option><option value="Somalia">Somalia</option><option value="Kenya">Kenya</option></select></div>
                      <div><label className="block text-sm font-medium text-gray-700">Employment Type</label><select name="employmentType" value={state.jobForm.employmentType} onChange={handleJobFormChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"><option value="Full-time">Full-time</option><option value="Part-time">Part-time</option><option value="Contract">Contract</option><option value="Freelance">Freelance</option></select></div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <button type="button" onClick={() => setState(s => ({ ...s, editingJob: null, jobForm: { title: '', description: '', skills: [], experience: '', budget: '', location: 'Remote', employmentType: 'Full-time', status: 'Open' } }))} className="bg-gray-300 text-gray-800 rounded-lg px-4 py-2 text-sm font-semibold hover:bg-gray-400 transition">Cancel</button>
                      <button type="submit" className="bg-[#0033A1] text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-[#0033A1]/90 transition" disabled={state.loading}>{state.loading ? 'Updating...' : 'Update Job'}</button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1"><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${job.status === 'Open' ? 'bg-green-100 text-green-600' : job.status === 'Closed' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'}`}>{job.status}</span></div>
                      <div className="text-xl font-bold text-[#0033A1] mb-2">{job.title}</div>
                      <div className="text-sm text-gray-600 mb-2">{job.description}</div>
                      <div className="flex flex-wrap gap-2 text-xs mb-2"><span className="bg-[#F7F8FA] rounded-full px-3 py-1">{job.location}</span><span className="bg-[#F7F8FA] rounded-full px-3 py-1">{job.experience} Years Exp</span><span className="bg-[#F7F8FA] rounded-full px-3 py-1">Budget: ${job.budget}</span><span className="bg-[#F7F8FA] rounded-full px-3 py-1">{job.employmentType || 'Full-time'}</span></div>
                      {job.requiredSkills && job.requiredSkills.length > 0 && <div className="flex flex-wrap gap-1">{job.requiredSkills.map((skill, i) => <span key={i} className="bg-blue-100 text-blue-600 rounded-full px-2 py-0.5 text-xs">{skill}</span>)}</div>}
                    </div>
                    <div className="flex flex-col items-end mt-4 md:mt-0">
                      <div className="text-[#0033A1] text-2xl font-bold">{job.status === 'Open' ? '🟢' : job.status === 'Closed' ? '🔴' : '🟡'}</div>
                      <div className="text-xs text-gray-500 mt-1">Posted: {new Date(job.createdAt).toLocaleDateString()}</div>
                      {job.matchedTalents && job.matchedTalents.length > 0 && <div className="text-xs text-gray-500 mt-1">{job.matchedTalents.length} applicants</div>}
                      <div className="flex gap-2 mt-2">
                        {job.matchedTalents && job.matchedTalents.length > 0 && (
                          <button 
                            onClick={() => window.location.href = `/job/${job._id}/talents`} 
                            className="bg-green-500 text-white rounded-lg p-2 text-xs font-semibold hover:bg-green-600 transition" 
                            title="View Applicants"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                          </button>
                        )}
                        <button onClick={() => handleEditJob(job)} className="bg-blue-500 text-white rounded-lg p-2 text-xs font-semibold hover:bg-blue-600 transition" title="Edit Job"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg></button>
                        <button onClick={() => handleDeleteJob(job._id)} className="bg-red-500 text-white rounded-lg p-2 text-xs font-semibold hover:bg-red-600 transition" title="Delete Job"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      </div>
      {state.showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
            <div className="flex items-center justify-center mb-6"><div className="bg-red-100 rounded-full p-4"><svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" /></svg></div></div>
            <div className="text-center mb-6"><h3 className="text-xl font-bold text-gray-900 mb-2">Delete Job Post</h3><p className="text-gray-600">Are you sure you want to delete this job post? This action cannot be undone.</p></div>
            <div className="flex gap-3">
              <button onClick={cancelDelete} className="flex-1 bg-gray-200 text-gray-800 rounded-lg px-4 py-3 font-semibold hover:bg-gray-300 transition" disabled={state.loading}>Cancel</button>
              <button onClick={confirmDeleteJob} className="flex-1 bg-red-500 text-white rounded-lg px-4 py-3 font-semibold hover:bg-red-600 transition flex items-center justify-center gap-2" disabled={state.loading}>{state.loading ? (<><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>Deleting...</>) : (<><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>Delete Job</>)}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 