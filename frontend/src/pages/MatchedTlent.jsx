import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

// Skeleton Loader (still relevant)
function MatchedTalentsSkeleton() {
    return (
        <div className="talent-listings grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 px-10 gap-6">
            {[...Array(6)].map((_, idx) => (
                <div key={idx} className="talent-card bg-white w-[300px] h-65 rounded-3xl p-4 shadow-md flex flex-col items-center animate-pulse">
                    <div className="flex items-center mb-3 w-full">
                        <div className="w-16 h-16 rounded-full bg-gray-200 mr-4"></div>
                        <div className="flex flex-col flex-grow">
                            <div className="h-5 w-3/4 bg-gray-200 rounded mb-1"></div>
                            <div className="h-4 w-1/2 bg-gray-100 rounded"></div>
                        </div>
                    </div>
                    <div className="h-4 w-2/3 bg-gray-100 rounded mb-4 w-full text-left"></div>
                    <div className="flex flex-wrap justify-center gap-2 mb-4 w-full">
                        {[...Array(3)].map((_, sIdx) => (
                            <span key={sIdx} className="bg-gray-100 rounded-full py-1 px-3 text-xs h-6 w-20"></span>
                        ))}
                    </div>
                    <div className="talent-actions mt-5 flex gap-3 w-full justify-center">
                        <div className="h-9 w-28 bg-gray-200 rounded-full"></div>
                        <div className="h-9 w-28 bg-gray-200 rounded-full"></div>
                    </div>
                </div>
            ))}
        </div>
    );
}

function MatchedTlent() {
    const { id: jobId } = useParams();
    const [talents, setTalents] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [skillTerm, setSkillTerm] = useState('');
    const [filteredTalents, setFilteredTalents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    // Dib u soo celinta jobDetails state-ka
    const [jobDetails, setJobDetails] = useState(null);

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };

    const handleSkillChange = (event) => {
        setSkillTerm(event.target.value);
    };

    useEffect(() => {
        if (!jobId) {
            setError('Job ID lama helin URL-ka. Fadlan hubi in URL-kaagu sax yahay.');
            setLoading(false);
            return;
        }

        setLoading(true);
        setError(null);

        const token = localStorage.getItem('jwtToken');

        if (!token) {
            setError('Fadlan soo gal si aad u aragto talents-ka la xiriira shaqadan.');
            setLoading(false);
            return;
        }

        axios.get(`http://localhost:3000/api/v1/employers/jobs/${jobId}/talents`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
            .then(res => {
                // Halkan waa dib u hagaajinta muhiimka ah:
                // Waxaan ka soo qaadanay data.talents iyo data.job object-ga jawaabta
                const { talents: fetchedTalents, job: fetchedJob } = res.data.data || {};

                setTalents(Array.isArray(fetchedTalents) ? fetchedTalents : []);
                setJobDetails(fetchedJob); // Kaydi faahfaahinta shaqada
                console.log("Matched Talents fetched:", fetchedTalents);
                console.log("Job Details fetched:", fetchedJob);
            })
            .catch(err => {
                console.error("Error fetching matched talents:", err);
                if (err.response) {
                    setError(`Server error: ${err.response.status} - ${err.response.data?.message || 'Unknown server error'}`);
                } else if (err.request) {
                    setError('Network error: Server-ku kama jawaabin. Hubi in backend-kaagu shaqaynayo.');
                } else {
                    setError(`Error: ${err.message}`);
                }
            })
            .finally(() => {
                setLoading(false);
            });
    }, [jobId]);

    useEffect(() => {
        const safeLowerCase = (value) => {
            if (value === null || value === undefined) {
                return '';
            }
            return String(value).toLowerCase();
        };

        const results = talents.filter(talent => {
            const nameMatches = talent.name ? safeLowerCase(talent.name).includes(safeLowerCase(searchTerm)) : false;
            const titleMatches = talent.title ? safeLowerCase(talent.title).includes(safeLowerCase(searchTerm)) : false;

            const skillMatches = skillTerm === '' ||
                (Array.isArray(talent.skills) &&
                    talent.skills.some(skill => safeLowerCase(skill).includes(safeLowerCase(skillTerm))));

            return (nameMatches || titleMatches) && skillMatches;
        });
        setFilteredTalents(results);
    }, [searchTerm, skillTerm, talents]);


    if (loading) {
        return <MatchedTalentsSkeleton />;
    }

    if (error) {
        return (
            <div className="text-red-600 font-bold p-8 text-center bg-white rounded-lg shadow-lg m-8">
                <p>Cilad ayaa dhacday:</p>
                <p>{error}</p>
                <p className="mt-4 text-gray-700">Fadlan isku day mar kale ama la xiriir taageerada.</p>
            </div>
        );
    }

    if (!jobId) {
        return (
            <div className="text-red-600 font-bold p-8 text-center bg-white rounded-lg shadow-lg m-8">
                Job ID lama helin. Fadlan hubi URL-kaaga (tusaale: /matched-talents/YOUR_JOB_ID).
            </div>
        );
    }

    // Dib u hagaajinta fariinta "No talents found" si ay u isticmaasho jobDetails
    if (!talents.length && !loading) {
        return (
            <div className="matched-talents-container bg-gradient-to-b from-[#e0e7ff] to-[#c3daff] px-10 py-8 font-sans min-h-screen">
                <div className="header mb-7 text-blue-800 flex items-center gap-4">
                    <Link to="/" className="text-gray-600 hover:text-gray-800">
                        <svg className='w-10 h-10 bg-white rounded-full p-2' xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="m15 4l2 2l-6 6l6 6l-2 2l-8-8z"/></svg>
                    </Link>
                    <h1 className="page-title text-2xl font-bold text-gray-800">Matched Talents for Job ID: {jobId}</h1>
                    {jobDetails && (
                        <span className="text-gray-600 text-lg font-medium ml-4">({jobDetails.title})</span>
                    )}
                </div>

                <div className="filter-section flex flex-col sm:flex-row items-center justify-between mb-7 gap-4 bg-white p-6 rounded-lg shadow-md">
                    <div className="search-name flex-grow w-full sm:w-auto">
                        <label htmlFor="nameSearch" className="block text-gray-700 text-sm font-bold mb-2">Search by Name/Role</label>
                        <input
                            id="nameSearch"
                            type="text"
                            placeholder="e.g. Aysha Johnson or Developer"
                            className="shadow appearance-none border rounded-full w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            value={searchTerm}
                            onChange={handleSearchChange}
                        />
                    </div>
                    <div className="filter-skill flex-grow w-full sm:w-auto">
                        <label htmlFor="skillFilter" className="block text-gray-700 text-sm font-bold mb-2">Filter by Skill</label>
                        <input
                            id="skillFilter"
                            type="text"
                            placeholder="e.g. React, Python"
                            className="shadow appearance-none border rounded-full w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            value={skillTerm}
                            onChange={handleSkillChange}
                        />
                    </div>
                    <div className="apply-filters mt-7 sm:mt-0">
                        <button className="bg-[#a7ff83] hover:bg-[#8fd66c] text-gray-800 font-bold py-3 px-6 rounded-full focus:outline-none focus:shadow-outline w-full sm:w-auto">
                            Apply Filters
                        </button>
                    </div>
                </div>

                <div className="text-gray-500 text-center py-8 text-lg font-medium">
                    Ma jiraan talents la helay shaqadan.
                    {jobDetails && jobDetails.requiredSkills && jobDetails.requiredSkills.length > 0 && (
                        <p className="mt-2">Shaqadani waxay u baahan tahay xirfado ay ka mid yihiin: <strong>{jobDetails.requiredSkills.join(', ')}</strong>.</p>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="matched-talents-container bg-gradient-to-b from-[#e0e7ff] to-[#c3daff] px-10 py-8 font-sans min-h-screen">
            {/* Header */}
            <div className="header mb-7 text-blue-800 flex items-center gap-4">
                <Link to="/" className="text-gray-600 hover:text-gray-800">
                    <svg className='w-10 h-10 bg-white rounded-full p-2' xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="m15 4l2 2l-6 6l6 6l-2 2l-8-8z"/></svg>
                </Link>
                <h1 className="page-title text-2xl font-bold text-gray-800">Matched Talents for Job ID: {jobId}</h1>
                {jobDetails && (
                    <span className="text-gray-600 text-lg font-medium ml-4">({jobDetails.title})</span>
                )}
            </div>

            {/* Filter Section */}
            <div className="filter-section flex flex-col sm:flex-row items-center justify-between mb-7 gap-4 bg-white p-6 rounded-lg shadow-md">
                {/* Search by Name/Role */}
                <div className="search-name flex-grow w-full sm:w-auto">
                    <label htmlFor="nameSearch" className="block text-gray-700 text-sm font-bold mb-2">Search by Name/Role</label>
                    <input
                        id="nameSearch"
                        type="text"
                        placeholder="e.g. Aysha Johnson or Developer"
                        className="shadow appearance-none border rounded-full w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        value={searchTerm}
                        onChange={handleSearchChange}
                    />
                </div>

                {/* Filter by Skill */}
                <div className="filter-skill flex-grow w-full sm:w-auto">
                    <label htmlFor="skillFilter" className="block text-gray-700 text-sm font-bold mb-2">Filter by Skill</label>
                    <input
                        id="skillFilter"
                        type="text"
                        placeholder="e.g. React, Python"
                        className="shadow appearance-none border rounded-full w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        value={skillTerm}
                        onChange={handleSkillChange}
                    />
                </div>

                {/* Apply Filters Button (can be removed if filtering is instant) */}
                <div className="apply-filters mt-7 sm:mt-0">
                    <button className="bg-[#a7ff83] hover:bg-[#8fd66c] text-gray-800 font-bold py-3 px-6 rounded-full focus:outline-none focus:shadow-outline w-full sm:w-auto">
                        Apply Filters
                    </button>
                </div>
            </div>

            {/* Talent Listings */}
            {filteredTalents.length === 0 ? (
                <div className="text-gray-500 text-center py-8 text-lg font-medium">Ma jiraan talents la helay oo u dhigma raadintaada hadda.</div>
            ) : (
                <div className="talent-listings grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 px-0 sm:px-10 gap-6 justify-items-center">
                    {filteredTalents.map(talent => (
                        <div key={talent._id || talent.id} className="talent-card bg-white w-full max-w-xs md:w-[300px] rounded-3xl p-4 shadow-md flex flex-col items-center border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                            {/* Container for image and text */}
                            <div className="flex items-center mb-3 w-full">
                                <img src={talent.image || '/src/assets/default_avatar.png'} alt={talent.name || 'No Name'} className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-blue-300"/>
                                <div className="flex flex-col flex-grow">
                                    {/* Link to talent profile */}
                                    <Link to={`/talents/${talent._id || talent.id}`} className="text-blue-700 hover:underline">
                                        <h3 className="talent-name text-lg font-bold mb-1 text-gray-800 text-left w-full">{talent.name || 'No Name'}</h3>
                                        <p className="talent-title text-sm text-gray-600 mb-2 text-left w-full">{talent.title || 'No Title'}</p>
                                    </Link>
                                </div>
                            </div>

                            {/* Skills and buttons remain below */}
                            <div className="talent-experience text-sm text-gray-500 -mt-5 mb-4 w-full text-left">
                                {talent.experience ? `${talent.experience} Years Experience` : 'Experience: N/A'}
                            </div>
                            <div className="talent-skills flex flex-wrap gap-2 mb-4 w-full">
                                {talent.skills && talent.skills.length > 0 ? (
                                    talent.skills.slice(0, 3).map((skill, index) => (
                                        <span key={index} className="skill-tag bg-[#e0e7ff] rounded-full py-1 px-3 text-xs text-gray-600 border border-blue-200">{skill}</span>
                                    ))
                                ) : (
                                    <span className="skill-tag bg-gray-100 rounded-full py-1 px-3 text-xs text-gray-400">No Skills</span>
                                )}
                                {talent.skills && talent.skills.length > 3 && (
                                    <span className="skill-tag bg-[#e0e7ff] rounded-full py-1 px-3 text-xs text-gray-600 border border-blue-200">+{talent.skills.length - 3} more</span>
                                )}
                            </div>
                            <div className="talent-actions mt-5 flex gap-3 w-full justify-center">
                                {/* Link for "View Profile" button */}
                                <Link to={`/talents/${talent._id || talent.id}`} className="view-profile-btn border border-blue-600 text-blue-600 font-bold py-2 px-4 rounded-full focus:outline-none focus:shadow-outline text-sm hover:bg-blue-50 transition duration-300">
                                    View Profile
                                </Link>
                                <button className="shortlist-btn bg-blue-600 text-white font-bold py-2 px-4 rounded-full focus:outline-none focus:shadow-outline flex items-center gap-1 text-sm hover:bg-blue-700 transition duration-300">
                                    Shortlist <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><path fill="currentColor" d="m12 21l-1.45-1.3q-2.525-2.275-4.988-4.688T3.75 10.25Q2.775 9.1 2.388 8.05T2 5.75Q2 4.6 2.65 3.95T4.15 3.25q.95 0 1.7.35t1.45 1q.75.65 1.3 1.55t1.2 1.85q.65-1.15 1.225-2.05t1.325-1.55q.75-.65 1.5-.988t1.65-.337Q21 3.25 21.825 4.075T22.75 6.1q0 .9-.387 1.95t-1.013 2.15q-1 1.15-2.475 2.563T13.45 19.7L12 21Z"/></svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MatchedTlent;