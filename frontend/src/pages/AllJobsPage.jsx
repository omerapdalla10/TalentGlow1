import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

// Skeleton Loader for Job Listings
function JobsPageSkeleton() {
    return (
        <div className="job-listings flex flex-col gap-5">
            {[...Array(5)].map((_, idx) => ( // Display more skeletons for 'all jobs'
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

function AlljobsPage() {
    const navigate = useNavigate();
    const [allJobs, setAllJobs] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredJobs, setFilteredJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);

        // Fetch ALL jobs from your backend API
        axios.get('http://localhost:3000/api/v1/jobs?sort=-createdAt&status=Open')
            .then(res => {
                const jobsData = Array.isArray(res.data?.data?.data) ? res.data.data.data : [];
                setAllJobs(jobsData);
                setFilteredJobs(jobsData);
                console.log("All Jobs fetched from DB (no auth required):", jobsData);
            })
            .catch(err => {
                console.error("Error fetching all jobs:", err);
                setAllJobs([]);
                setFilteredJobs([]);
                if (err.response) {
                    setError(`Server error: ${err.response.status} - ${err.response.data?.message || 'Unknown error'}`);
                } else if (err.request) {
                    setError('Network error: Unable to connect to server. Fadlan hubi in backend-ku shaqeynayo.');
                } else {
                    setError(`Error: ${err.message}`);
                }
            })
            .finally(() => {
                setLoading(false);
            });
    }, []); // Empty dependency array means it runs once on mount

    useEffect(() => {
        const results = allJobs.filter(job => {
            // Helper function to safely convert to string and then lowercase
            const safeLowerCase = (value) => {
                if (value === null || value === undefined) {
                    return ''; // Return empty string for null/undefined
                }
                // Convert to string first, then to lowercase
                return String(value).toLowerCase();
            };

            return (
                safeLowerCase(job.title).includes(safeLowerCase(searchTerm)) ||
                safeLowerCase(job.companyName).includes(safeLowerCase(searchTerm)) ||
                (job.employerId && safeLowerCase(job.employerId.companyName).includes(safeLowerCase(searchTerm))) || // Check nested property
                safeLowerCase(job.location).includes(safeLowerCase(searchTerm)) ||
                safeLowerCase(job.experience).includes(safeLowerCase(searchTerm)) || // Halkan waa la hagaajiyay
                safeLowerCase(job.employmentType).includes(safeLowerCase(searchTerm)) ||
                safeLowerCase(job.level).includes(safeLowerCase(searchTerm)) ||
                (Array.isArray(job.requiredSkills) && job.requiredSkills.some(skill => safeLowerCase(skill).includes(safeLowerCase(searchTerm))))
            );
        });
        setFilteredJobs(results);
    }, [searchTerm, allJobs]);

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };

    return (
        <div className="recommended-jobs-container px-4 sm:px-10 bg-gradient-to-b from-[#e0e7ff] to-[#c3daff] py-8 font-sans min-h-screen">
            {/* Header */}
            <div className="header flex gap-2 items-center mb-7 text-gray-700">
                {/* Back button to Home page */}
                <Link to="/"><svg className=' w-10 h-10 bg-white rounded-full' xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="m15 4l2 2l-6 6l6 6l-2 2l-8-8z" /></svg> </Link>
                <h1 className="page-title text-xl font-bold">All Available Jobs</h1>
            </div>

            {/* Search Bar */}
            <div className="flex search-bar-container justify-between items-center bg-white rounded-full py-2 px-4 mb-7 w-[93%] shadow-md mx-auto">
                <div>
                    <input
                        type="text"
                        placeholder="Search for jobs..."
                        className="search-input flex-grow border-none outline-none py-1 px-2.5 text-base text-gray-600 placeholder-gray-400"
                        value={searchTerm}
                        onChange={handleSearchChange}
                    />
                </div>
                <div className='absolute right-12 sm:right-22'>
                    {/* Hubi in 'Vector.png' uu ku jiro wadada saxda ah, tusaale ahaan public folder */}
                    <img src="Vector.png" alt="Search Icon" />
                </div>
            </div>

            {/* Job Listings */}
            {loading ? (
                <JobsPageSkeleton />
            ) : error ? (
                <div className="text-red-500 text-center py-8">{error}</div>
            ) : filteredJobs.length === 0 ? (
                <div className="text-gray-500 text-center py-8">Ma jiraan shaqooyin la helay oo u dhigma raadintaada.</div>
            ) : (
                <div className="job-listings flex flex-col gap-5">
                    {filteredJobs.map(job => (
                        <div key={job._id} className="job-card relative bg-white rounded-lg p-4 shadow-md">
                            <div className="company-info flex items-center mb-3">
                                <span className="company-logo bg-[#ff69b4] text-white rounded-full p-1 w-7 h-7 flex justify-center items-center text-xs mr-3 flex-shrink-0">
                                    {job.companyName || (job.employerId?.companyName ? job.employerId.companyName[0] : 'C')}
                                </span>
                                <span className="company-name font-bold text-sm text-gray-800">{job.companyName || job.employerId?.companyName || 'Company'}</span>
                            </div>
                            <div className='flex justify-between'>
                                <div>
                                    <Link to={`/JobProfile/${job._id}`}><h2 className="job-title text-lg mb-3 font-bold">{job.title}</h2></Link>
                                    <div className="job-tags flex flex-wrap gap-2 mb-3">
                                        <span className="tag bg-[#e0e7ff] rounded-full py-1 px-3 text-xs text-gray-600">{job.experience ? `${job.experience} Years Experience` : 'N/A Exp'}</span>
                                        <span className="tag bg-[#e0e7ff] rounded-full py-1 px-3 text-xs text-gray-600">{job.employmentType || 'N/A Type'}</span>
                                        <span className="tag bg-[#e0e7ff] rounded-full py-1 px-3 text-xs text-gray-600">{job.status || 'N/A Status'}</span>
                                        <span className="tag bg-[#e0e7ff] rounded-full py-1 px-3 text-xs text-gray-600">
                                            {job.requiredSkills && job.requiredSkills.length > 0 ? job.requiredSkills[0] : 'N/A Skill'}
                                        </span>
                                    </div>
                                </div>
                                <div>
                                    <span className="salary font-bold text-gray-800">{job.budget ? `$${job.budget}` : 'N/A Budget'}</span>
                                </div>
                            </div>
                            <div className="salary-location absolute right-2 bottom-3 text-sm text-gray-600">
                                <span className="location text-gray-600">{job.location || 'N/A Location'}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default AlljobsPage;