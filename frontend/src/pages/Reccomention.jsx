import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Reccomention() {
    const navigate = useNavigate()

    // Sample job data (replace with your actual data source)
    const allJobs = [
        {
            id: 1,
            companyLogo: 'C',
            companyName: 'Chris Do',
            jobTitle: 'Data Science Consultant',
            experience: '8 Years Experience',
            type: 'Full-Time',
            level: 'Expert',
            skill: 'Adobe XD',
            salary: '$117k/Yearly',
            location: 'Mogadishu, Somalia'
        },
        {
            id: 2,
            companyLogo: 'C',
            companyName: 'Chris Do',
            jobTitle: 'Senior Motion Graphics Designer',
            experience: '8 Years Experience',
            type: 'Full-Time',
            level: 'Expert',
            skill: 'Adobe XD',
            salary: '$135k/Yearly',
            location: 'Mogadishu, Somalia'
        },
         {
            id: 3,
            companyLogo: 'C',
            companyName: 'Chris Do',
            jobTitle: 'Senior Motion Graphics Designer',
            experience: '8 Years Experience',
            type: 'Full-Time',
            level: 'Expert',
            skill: 'Adobe XD',
            salary: '$175k/Yearly',
            location: 'Mogadishu, Somalia'
        },
         {
            id: 4,
            companyLogo: 'C',
            companyName: 'Chris Do',
            jobTitle: 'Senior Motion Graphics Designer',
            experience: '8 Years Experience',
            type: 'Full-Time',
            level: 'Expert',
            skill: 'Adobe XD',
            salary: '$105k/Yearly',
            location: 'Mogadishu, Somalia'
        },
         {
            id: 5,
            companyLogo: 'C',
            companyName: 'Chris Do',
            jobTitle: 'Senior Motion Graphics Designer',
            experience: '8 Years Experience',
            type: 'Full-Time',
            level: 'Expert',
            skill: 'Adobe XD',
            salary: '$14k/Yearly',
            location: 'Mogadishu, Somalia'
        },
         {
            id: 6,
            companyLogo: 'C',
            companyName: 'Chris Do',
            jobTitle: 'Senior Motion Graphics Designer',
            experience: '8 Years Experience',
            type: 'Full-Time',
            level: 'Expert',
            skill: 'Adobe XD',
            salary: '$15k/Yearly',
            location: 'Mogadishu, Somalia'
        },
         {
            id: 7,
            companyLogo: 'C',
            companyName: 'Chris Do',
            jobTitle: 'Senior Motion Graphics Designer',
            experience: '8 Years Experience',
            type: 'Full-Time',
            level: 'Expert',
            skill: 'Adobe XD',
            salary: '$180k/Yearly',
            location: 'Mogadishu, Somalia'
        },
         {
            id: 8,
            companyLogo: 'C',
            companyName: 'Chris Do',
            jobTitle: 'Senior Motion Graphics Designer',
            experience: '8 Years Experience',
            type: 'Full-Time',
            level: 'Expert',
            skill: 'Adobe XD',
            salary: '$190k/Yearly',
            location: 'Mogadishu, Somalia'
        },
         {
            id: 9,
            companyLogo: 'C',
            companyName: 'Chris Do',
            jobTitle: 'Senior Motion Graphics Designer',
            experience: '8 Years Experience',
            type: 'Full-Time',
            level: 'Expert',
            skill: 'Adobe XD',
            salary: '$145k/Yearly',
            location: 'Mogadishu, Somalia'
        },
    ]

    const [searchTerm, setSearchTerm] = useState('');
    const [filteredJobs, setFilteredJobs] = useState(allJobs);

    useEffect(() => {
        const results = allJobs.filter(job =>
            job.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.experience.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.level.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.skill.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredJobs(results);
    }, [searchTerm]); // Re-run effect when searchTerm changes

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };


    return (
        <div className="recommended-jobs-container px-10 bg-gradient-to-b from-[#e0e7ff] to-[#c3daff]  py-8 font-sans min-h-screen">
            {/* Header */}
            <div className="header flex gap-2 items-center mb-7 text-gray-700">
                <Link to="/Talentpro"><svg className=' w-10 h-10 bg-white rounded-full' xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="m15 4l2 2l-6 6l6 6l-2 2l-8-8z" /></svg> </Link>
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
            <div className="job-listings flex flex-col gap-5">
                {filteredJobs.map(job => (
                    <div key={job.id} className="job-card relative bg-white rounded-lg p-4 shadow-md">
                        <div className="company-info flex items-center mb-3">
                            <span className="company-logo bg-[#ff69b4] text-white rounded-full p-1 w-7 h-7 flex justify-center items-center text-xs mr-3 flex-shrink-0">{job.companyLogo}</span>
                            <span className="company-name font-bold text-sm text-gray-800">{job.companyName}</span>
                        </div>
                        <div>
                            
                        </div>
                        <div className='flex justify-between'>
                            <div>
                            <Link to='/JobPro'><h2 className="job-title text-lg mb-3 font-bold">{job.jobTitle}</h2></Link>
                        <div className="job-tags flex flex-wrap gap-2 mb-3">
                            <span className="tag bg-[#e0e7ff] rounded-full py-1 px-3 text-xs text-gray-600">{job.experience}</span>
                            <span className="tag bg-[#e0e7ff] rounded-full py-1 px-3 text-xs text-gray-600">{job.type}</span>
                            <span className="tag bg-[#e0e7ff] rounded-full py-1 px-3 text-xs text-gray-600">{job.level}</span>
                            <span className="tag bg-[#e0e7ff] rounded-full py-1 px-3 text-xs text-gray-600">{job.skill}</span>
                        </div>

                            </div>
                        
                        <div>
                        <span className="salary font-bold text-gray-800">{job.salary}</span>
                        </div>
                        </div>
                        
                        <div className="salary-location absolute right-2 bottom-3 text-sm text-gray-600">
                            <span className="location text-gray-600">{job.location}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Reccomention