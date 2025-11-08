import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios';

// Skeleton Loader for Recommended Jobs
function ReccomentionSkeleton() {
  return (
    <div className="job-listings flex flex-col gap-5">
      {[...Array(3)].map((_, idx) => (
        <div key={idx} className="job-card relative bg-white rounded-lg p-4 shadow-md animate-pulse">
          <div className="company-info flex items-center mb-3">
            <span className="company-logo bg-gray-200 rounded-full w-7 h-7 flex justify-center items-center mr-3" />
            <span className="h-4 w-24 bg-gray-200 rounded" />
          </div>
          <div className='flex justify-between'>
            <div>
              <div className="h-5 w-40 bg-gray-200 rounded mb-3" />
              <div className="job-tags flex flex-wrap gap-2 mb-3">
                {[...Array(4)].map((_, tIdx) => (
                  <span key={tIdx} className="bg-gray-100 rounded-full py-2 px-6 h-4 w-20 inline-block" />
                ))}
              </div>
            </div>
            <div>
              <span className="h-5 w-16 bg-gray-200 rounded block" />
            </div>
          </div>
          <div className="salary-location absolute right-2 bottom-3 text-sm">
            <span className="h-4 w-20 bg-gray-100 rounded block" />
          </div>
        </div>
      ))}
    </div>
  );
}

function Reccomention() {
    const navigate = useNavigate()

    const [allJobs, setAllJobs] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredJobs, setFilteredJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        const token = localStorage.getItem('jwtToken');
        if (!token || token === 'undefined' || token === 'null') {
            alert('Fadlan login samee si aad u aragto shaqooyinka.');
            setAllJobs([]);
            setFilteredJobs([]);
            setLoading(false);
            return;
        }
        axios.get('http://localhost:3000/api/v1/jobs?limit=100&page=1&sort=-createdAt&status=Open', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        .then(res => {
            // Hubi in jobs uu yahay array
            const jobs = Array.isArray(res.data?.data?.data) ? res.data.data.data : [];
            setAllJobs(jobs);
            setFilteredJobs(jobs);
        })
        .catch(err => {
            setAllJobs([]);
            setFilteredJobs([]);
            alert('Error fetching jobs');
        })
        .finally(() => {
            setLoading(false);
        });
    }, []);

    useEffect(() => {
        const results = allJobs.filter(job =>
            (job.jobTitle || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (job.companyName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (job.location || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (job.experience || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (job.type || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (job.level || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (job.skill || '').toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredJobs(results);
    }, [searchTerm, allJobs]);

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };

    return (
        <div className="recommended-jobs-container px-10 bg-gradient-to-b from-[#e0e7ff] to-[#c3daff]  py-8 font-sans min-h-screen">
            {/* Header */}
            <div className="header flex gap-2 items-center mb-7 text-gray-700">
                <Link to="/Talentpro"><svg className=' w-10 h-10 bg-white rounded-full' xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="m15 4l2 2l-6 6l6 6l-2 2l-8-8z" /></svg> </Link>
                <h1 className="page-title text-xl font-bold">Recommended Jobs</h1>
            </div>

            {/* Search Bar */}
            <div className=" flex  search-bar-container justify-between items-center bg-white rounded-full py-2 px-4 mb-7 w-[93%] shadow-md">
                <div>
                <input 
                    type="text"
                    placeholder="Search for Course Here..."
                    className="search-input flex-grow  border-none outline-none py-1 px-2.5 text-base text-gray-600 placeholder-gray-400"
                    value={searchTerm}
                    onChange={handleSearchChange}
                    />
                </div>
                <div className='absolute right-22' >
                    <img src="Vector.png" alt="" />
                </div>
            </div>

            {/* Job Listings */}
            {loading ? (
                <ReccomentionSkeleton />
            ) : (
                <div className="job-listings flex flex-col gap-5">
                    {Array.isArray(filteredJobs) && filteredJobs.map(job => (
                        <div key={job._id} className="job-card relative bg-white rounded-lg p-4 shadow-md">
                            <div className="company-info flex items-center mb-3">
                                <span className="company-logo bg-[#ff69b4] text-white rounded-full p-1 w-7 h-7 flex justify-center items-center text-xs mr-3 flex-shrink-0">
                                    {job.companyLogo || (job.employerId?.companyName ? job.employerId.companyName[0] : 'C')}
                                </span>
                                <span className="company-name font-bold text-sm text-gray-800">{job.companyName || job.employerId?.companyName || 'Company'}</span>
                            </div>
                            <div className='flex justify-between'>
                                <div>
                                    <Link to={`/JobProfile/${job._id}`}><h2 className="job-title text-lg mb-3 font-bold">{job.title}</h2></Link>
                                    <div className="job-tags flex flex-wrap gap-2 mb-3">
                                        <span className="tag bg-[#e0e7ff] rounded-full py-1 px-3 text-xs text-gray-600">{job.experience ? `${job.experience} Years Experience` : ''}</span>
                                        <span className="tag bg-[#e0e7ff] rounded-full py-1 px-3 text-xs text-gray-600">{job.employmentType}</span>
                                        <span className="tag bg-[#e0e7ff] rounded-full py-1 px-3 text-xs text-gray-600">{job.status}</span>
                                        <span className="tag bg-[#e0e7ff] rounded-full py-1 px-3 text-xs text-gray-600">{job.requiredSkills && job.requiredSkills.length > 0 ? job.requiredSkills[0] : ''}</span>
                                    </div>
                                </div>
                                <div>
                                    <span className="salary font-bold text-gray-800">{job.budget ? `$${job.budget}` : ''}</span>
                                </div>
                            </div>
                            <div className="salary-location absolute right-2 bottom-3 text-sm text-gray-600">
                                <span className="location text-gray-600">{job.location}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Reccomention