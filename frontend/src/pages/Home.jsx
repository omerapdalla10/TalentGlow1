import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Hormuud from '../assets/Hormuud.png'; // Hubi waddada saxda ah ee sawirrada
import IBSbank from '../assets/IBS.png';     // Hubi waddada saxda ah ee sawirrada
import BBbank from '../assets/BBbank.png';   // Hubi waddada saxda ah ee sawirrada
import { Link, useNavigate } from 'react-router-dom';

// Skeleton Loader for Latest Jobs
function LatestJobsSkeleton() {
    return (
        <div className="flex flex-col sm:flex-row flex-grow gap-4 sm:gap-4 pb-4 w-full">
            {[...Array(3)].map((_, idx) => (
                <div key={idx} className="flex-none sm:w-75 w-80 bg-white p-4 sm:p-6 rounded-lg border border-gray-200 animate-pulse">
                    <div className="flex flex-wrap gap-6 sm:gap-2 mb-4">
                        {[...Array(3)].map((_, bIdx) => (
                            <span key={bIdx} className="bg-gray-200 h-7 w-20 rounded-md inline-block" />
                        ))}
                    </div>
                    <div className="h-6 w-32 bg-gray-200 rounded mb-2" />
                    <div className="h-4 w-24 bg-gray-100 rounded mb-4" />
                    <div className="flex justify-between items-center">
                        <div className="bg-gray-200 h-9 w-24 rounded-md" />
                        <div className="flex items-center gap-2">
                            <div className="w-5 h-5 bg-gray-200 rounded-full" />
                            <div className="h-4 w-16 bg-gray-100 rounded" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

function Home() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate(); // Halkan ku abuur useNavigate instance

    useEffect(() => {
        const fetchJobs = async () => {
            setLoading(true);
            setError(null); // Reset error
            try {
                // Fetch only the 3 latest jobs, sorted by creation date (newest first)
                const response = await axios.get('http://localhost:3000/api/v1/jobs?limit=3&sort=-createdAt', {
                    timeout: 10000, // 10 second timeout
                    headers: {
                        'Content-Type': 'application/json',
                        // Haddii home page-kaagu uusan u baahnayn authentication si uu u soo bandhigo 3da shaqo ee ugu dambeysa, waad ka saari kartaa token-ka halkan.
                        // Laakiin haddii loo baahdo, waa inaad ku darto sida hoose:
                        // 'Authorization': `Bearer ${localStorage.getItem('jwtToken')}`
                    }
                });

                const jobsData = Array.isArray(response.data.data?.data) ? response.data.data.data : [];
                setJobs(jobsData);
            } catch (err) {
                console.error('Error fetching latest jobs:', err);
                if (err.response) {
                    setError(`Server error: ${err.response.status} - ${err.response.data?.message || 'Unknown error'}`);
                } else if (err.request) {
                    setError('Network error: Unable to connect to server. Please check if the backend is running on port 3000.');
                } else {
                    setError(`Error: ${err.message}`);
                }
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    // Function to navigate to the AllJobsPage
    const handleExploreAllJobs = () => {
        navigate('/all-jobs'); // Waxaad u beddeli kartaa route-kan waxaad rabto
    };

    return (
        <div className="min-h-screen bg-white px-4 sm:px-7">
            {/* Hero Section */}
            <section className="relative bg-[#0033A1] text-white h-auto sm:h-[500px] p-6 sm:p-20 top-2 rounded-b-[30px] sm:rounded-b-[50px] rounded-t-[30px] sm:rounded-t-[50px]">
                {/* Background Image/Overlay - Placeholder */}
                <div className="absolute inset-0 bg-cover bg-center rounded-b-[30px] sm:rounded-b-[50px]" style={{ backgroundImage: "url('/src/assets/BgStar.png')", opacity: 0.9 }}></div>
                <div className="relative z-10 container mx-auto text-center">
                    {/* Small text above heading */}
                    <p className="text-white text-sm mb-4 sm:mb-7 border-1 border-blue-300 rounded-full p-2 w-full sm:w-3/8 mx-auto text-center">Find, hire & manage your offshore team seamlessly.</p>
                    {/* Main Heading */}
                    <h1 className="text-2xl sm:text-4xl md:text-5xl font-medium mb-4 sm:mb-7">Hire Top Talents quickly <br /> with AI & Human Intelligence</h1>
                    {/* Subtext */}
                    <p className="text-sm mb-6 sm:mb-10 max-w-2xl mx-auto sm:ml-60">Upirem is an end-to-end AI-hiring platform for tech companies to hire top engineering & marketing talents from India.</p>
                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <button className="bg-[#B3FE4A] text-[#0033A1] hover:bg-[#B3FE4A] font-bold py-3 px-8 rounded-full transition duration-300">Hire a Talent</button>
                        <button className="border border-white text-white font-bold py-3 px-8 rounded-full transition duration-300">Find a Job</button>
                    </div>
                </div>
            </section>

            {/* Logos Section */}
            <section className="py-6 sm:py-10 bg-white overflow-hidden">
                <div className="container mx-auto text-center">
                    {/* Text above logos */}
                    <p className="text-gray-600 text-sm mb-6">100,000+ customers in over 120 countries grow their business with Revoce</p>
                    <div className="relative flex overflow-x-hidden">
                        <div className="flex animate-scroll space-x-10 sm:space-x-20 px-4 sm:px-10">
                            {/* First set of logos */}
                            <img src={Hormuud} alt="Company Logo 1" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                            <img src={IBSbank} alt="Company Logo 3" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                            <img src={BBbank} alt="Company Logo 4" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                            <img src={Hormuud} alt="Company Logo 5" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                            <img src={IBSbank} alt="Company Logo 3" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                            <img src={BBbank} alt="Company Logo 4" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                            <img src={Hormuud} alt="Company Logo 5" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                            <img src={IBSbank} alt="Company Logo 3" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                            <img src={BBbank} alt="Company Logo 4" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                            <img src={Hormuud} alt="Company Logo 5" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />

                            {/* Duplicate set for seamless loop */}
                            <img src={Hormuud} alt="Company Logo 1" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                            <img src={IBSbank} alt="Company Logo 3" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                            <img src={BBbank} alt="Company Logo 4" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                            <img src={Hormuud} alt="Company Logo 5" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                            <img src={IBSbank} alt="Company Logo 3" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                            <img src={BBbank} alt="Company Logo 4" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                            <img src={Hormuud} alt="Company Logo 5" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                            <img src={IBSbank} alt="Company Logo 3" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                            <img src={BBbank} alt="Company Logo 4" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                            <img src={Hormuud} alt="Company Logo 5" className="h-6 sm:h-8 w-16 sm:w-20 flex-shrink-0" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Latest Jobs Section */}
            <section className="py-8 sm:py-16 gap-10 bg-white">
                <div className="container mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start gap-6 sm:gap-8">
                    {/* Left Column: Heading and Button */}
                    <div className="flex flex-col items-start gap-4 sm:gap-6 w-full md:w-1/3">
                        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800">Latest Jobs <br /> Opportunity</h2>
                        {/* Halkan waxaan ku darnay onClick event si uu u wareejiyo */}
                        <button
                            className="bg-[#0033A1] hover:bg-[#0033A1] text-white font-bold py-3 px-6 rounded-full transition duration-300 self-start"
                            onClick={handleExploreAllJobs}
                        >
                            Explore Jobs
                        </button>
                    </div>
                    {/* Right Column: Job Cards Container */}
                    <div className="flex flex-col sm:flex-row flex-grow gap-4 sm:gap-4 pb-4 ">
                        {loading ? (
                            <LatestJobsSkeleton />
                        ) : error ? (
                            <div className="text-red-500 text-center py-8">{error}</div>
                        ) : jobs.length === 0 ? (
                            <div className="text-gray-500 text-center py-8">No jobs available at the moment.</div>
                        ) : (
                            jobs.map((job) => (
                                <div key={job._id} className="flex-none sm:w-75 w-80 bg-white p-4 sm:p-6 rounded-lg border border-gray-200">
                                    <div className="flex flex-wrap gap-6 sm:gap-2 mb-4">
                                        <span className="bg-[#EAF1FF] border border-[#0033A1]/50 text-[#000000] text-xs font-medium px-2.5 py-2 rounded-md">{job.employmentType || 'Full-time'}</span>
                                        <span className="bg-[#EAF1FF] border border-[#0033A1]/50 text-[#000000] text-xs font-medium px-2.5 py-2 rounded-md">{job.location || 'Remote'}</span>
                                        <span className="bg-[#EAF1FF] border border-[#0033A1]/50 text-[#000000] text-xs font-medium px-2.5 py-2 rounded-md">{job.budget ? `$${job.budget}` : 'N/A'}</span>
                                    </div>
                                    <h3 className="font-bold text-lg text-gray-800 mb-1">{job.title}</h3>
                                    <p className="text-gray-600 text-sm mb-4">{job.experience ? `${job.experience} years exp.` : 'Experience not specified'}</p>
                                    <div className="flex justify-between items-center">
                                        <button className="bg-[#B3FE4A] text-[#0033A1] text-sm py-2 px-4 rounded-md transition duration-300">Apply</button>
                                        <div className="flex items-center text-gray-500 text-sm">
                                            <img className='w-5 h-5 mr-1' src="people.png" alt="" />
                                            <span>{job.matchedTalents?.length || 0} Matched</span>
                                        </div>
                                        <Link to={`/MatchTalent/${job._id}`} className="ml-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold hover:bg-blue-200 transition">View Matches</Link>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </section>
            {/* New Section: Enjoy the benefits */}
            <section className="py-8 sm:py-16 bg-white">
                <div className="container mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-8 sm:gap-12">
                    {/* Left Column: Text Content */}
                    <div className="w-full md:w-1/2 flex flex-col items-start">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 leading-tight mb-6">
                            Enjoy the benefits of having everything For Employers
                        </h2>
                        <ul className="text-gray-700 text-base sm:text-lg space-y-4 mb-8">
                            <li className="flex items-center gap-3">
                                <span className="w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#B3FE4A] flex-shrink-0">
                                    <svg className="w-5 h-5 text-[#B3FE4A]" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </span>
                                <span>Access a curated pool of top-tier talent</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#B3FE4A] flex-shrink-0">
                                    <svg className="w-5 h-5 text-[#B3FE4A]" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </span>
                                <span>Streamlined hiring process with AI- matching</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#B3FE4A] flex-shrink-0">
                                    <svg className="w-5 h-5 text-[#B3FE4A]" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </span>
                                <span>Reduce time-to-hire and find the perfect fit</span>
                            </li>
                        </ul>
                        <button className="bg-[#0033A1] text-white hover:bg-blue-800 font-bold py-3 sm:py-5 px-6 sm:px-8 rounded-full transition duration-300">
                            Get Started For Free
                        </button>
                    </div>

                    {/* Right Column: Image */}
                    <div className="w-full md:w-1/2 flex justify-center">
                        <img src="oneplat.jpg" alt="Business Woman" className="rounded-[20px] sm:rounded-[30px] w-full max-w-lg shadow-lg" />
                    </div>
                </div>
            </section>
            {/* Feature Cards Section */}
            <section className="py-8 sm:py-16 bg-white px-4 sm:px-38">
                <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                    {/* For Employers Card */}
                    <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 flex flex-col gap-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                            <img src="twoperson.png" alt="" className="w-8 sm:w-10 h-8 sm:h-10" />
                            <h3 className="font-bold text-lg sm:text-xl text-gray-800">For Employers</h3>
                        </div>
                        <ul className="text-gray-700 text-sm space-y-2">
                            <li className="flex items-start gap-2">
                                <span className="w-5 sm:w-6 h-5 sm:h-6 flex items-center justify-center rounded-full bg-green-100 mt-1">
                                    <svg className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </span>
                                <span>Access a curated pool of top-tier talent.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-5 sm:w-6 h-5 sm:h-6 flex items-center justify-center rounded-full bg-green-100 mt-1">
                                    <svg className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </span>
                                <span>Streamlined hiring process with AI-powered .</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-5 sm:w-6 h-5 sm:h-6 flex items-center justify-center rounded-full bg-green-100 mt-1">
                                    <svg className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </span>
                                <span>Reduce time-to-hire and find the perfect fit.</span>
                            </li>
                        </ul>
                    </div>
                    {/* For Talent Card */}
                    <div className="border border-gray-200 rounded-xl p-6 sm:p-8 flex flex-col gap-4">
                        <div className="flex items-center gap-2 mb-2">
                            <img src="twoperson1.png" alt="" className="w-8 sm:w-10 h-8 sm:h-10" />
                            <h3 className="font-bold text-lg sm:text-xl text-gray-800">For Talent</h3>
                        </div>
                        <ul className="text-gray-700 text-sm space-y-2">
                            <li className="flex items-start gap-2">
                                <span className="w-5 sm:w-6 h-5 sm:h-6 flex items-center justify-center rounded-full bg-blue-100 mt-1">
                                    <svg className="w-3 sm:w-4 h-3 sm:h-4 text-blue-500" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </span>
                                <span>Discover exclusive job opportunities.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-5 sm:w-6 h-5 sm:h-6 flex items-center justify-center rounded-full bg-blue-100 mt-1">
                                    <svg className="w-3 sm:w-4 h-3 sm:h-4 text-blue-500" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </span>
                                <span>Showcase your skills to leading companies.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-5 sm:w-6 h-5 sm:h-6 flex items-center justify-center rounded-full bg-blue-100 mt-1">
                                    <svg className="w-3 sm:w-4 h-3 sm:h-4 text-blue-500" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </span>
                                <span>Negotiate better terms and grow your career.</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* How it Works Section */}
            <section className="sm:flex justify-center items-center py-8 sm:py-16 ">
                <div className="bg-[#0033A1] rounded-[20px] sm:rounded-[40px] w-[95vw] sm:w-[90vw] max-w-6xl flex flex-col md:flex-row p-6 sm:p-10 gap-6 sm:gap-10 shadow-lg">
                    {/* Left Side */}
                    <div className="flex-1 flex flex-col justify-center">
                        <div className="flex items-center gap-3 sm:-mt-25 mb-4">
                            <span className="text-yellow-300 text-2xl sm:text-3xl">⚙️</span>
                            <h3 className="text-2xl sm:text-3xl font-bold text-white">How it Works</h3>
                        </div>
                        <p className="text-white/90 ml-1 mb-6 sm:mb-8 max-w-md">
                            Spend less time looking for work.
                            We'll help you through<br className="hidden sm:block" /> the hardest
                            part of your job search — smarter, faster, easier.
                        </p>
                        <button className="bg-[#B3FE4A] text-[#0033A1] font-bold py-3 px-6 sm:px-8 rounded-lg transition duration-300 flex items-center gap-2 w-fit">
                            Start your free trial <img src="R.png" alt="" />
                        </button>
                    </div>
                    {/* Right Side */}
                    <div className="flex-1 flex flex-col gap-3 sm:gap-4">
                        {/* Step Cards */}
                        <div className="bg-white/10 rounded-lg p-3 sm:p-4 text-white shadow flex gap-3 items-start">
                            <img src="Frame 1.png" alt="" className="w-6 sm:w-8 h-8 sm:h-10" />
                            <div>
                                <h4 className="font-bold text-sm sm:text-base">Tell us what you need</h4>
                                <p className="text-white/80 font-montserrat text-xs sm:text-sm">We'll Get in Touch with you to Understand your Requirement.</p>
                            </div>
                        </div>
                        <div className="bg-white/10 rounded-lg p-3 sm:p-4 text-white shadow flex gap-3 items-start">
                            <img src="Frame 1.png" alt="" className="w-6 sm:w-8 h-8 sm:h-10" />
                            <div>
                                <h4 className="font-bold text-sm sm:text-base">Meet the top talent</h4>
                                <p className="text-white/80 text-xs sm:text-sm">Get 3 to 5 suitable, pre-vetted candidates in 48 hours.</p>
                            </div>
                        </div>
                        <div className="bg-white/10 rounded-lg p-3 sm:p-4 text-white shadow flex gap-3 items-start">
                            <img src="Frame 2.png" alt="" className="w-6 sm:w-8 h-8 sm:h-10" />

                            <div>
                                <h4 className="font-bold text-sm sm:text-base">Interview with ease</h4>
                                <p className="text-white/80 text-xs sm:text-sm">Choose the candidate that aligns with your needs.</p>
                            </div>
                        </div>
                        <div className="bg-white/10 rounded-lg p-3 sm:p-4 text-white shadow flex gap-3 items-start">
                            <img className="w-7 sm:w-9 h-9 sm:h-11" src="Frame 3.png" alt="" />
                            <div>
                                <h4 className="font-bold text-sm sm:text-base">Hire with confidence</h4>
                                <p className="text-white/80 text-xs sm:text-sm">Once you decide, we'll take care of the onboarding process for you.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;