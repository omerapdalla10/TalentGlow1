import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Hormuud from '../assets/Hormuud.png'
// import Salaama from '../assets/SalaamaBank.jpg'
import IBSbank from '../assets/IBS.png'
import BBbank from '../assets/BBbank.png'


function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/v1/jobs');
        setJobs(response.data.jobs || response.data); // Adjust if your API response is different
      } catch (err) {
        setError('Failed to load jobs');
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  return <>
    <div className="min-h-screen bg-white px-4 sm:px-7">
      {/* Hero Section */}
      <section className="relative bg-[#0033A1] text-white h-auto sm:h-[500px] p-6 sm:p-20 top-2 rounded-b-[30px] sm:rounded-b-[50px] rounded-t-[30px] sm:rounded-t-[50px]">
        {/* Background Image/Overlay - Placeholder */}
        {/* You'll need to add a background image here and adjust opacity/overlay as needed */}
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
      <section className="py-8 sm:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start gap-6 sm:gap-8">
          {/* Left Column: Heading and Button */}
          <div className="flex flex-col items-start gap-4 sm:gap-6 w-full md:w-1/3">
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800">Latest Jobs <br/> Opportunity</h2>
            <button className="bg-[#0033A1] hover:bg-[#0033A1] text-white font-bold py-3 px-8 rounded-full transition duration-300 self-start">Explore</button>
          </div>
          {/* Right Column: Job Cards Container */}
          <div className="flex flex-col sm:flex-row flex-grow gap-4 sm:gap-6 pb-4 ">
            {loading ? (
              <div>Loading jobs...</div>
            ) : error ? (
              <div className="text-red-500">{error}</div>
            ) : jobs.length === 0 ? (
              <div>No jobs found.</div>
            ) : (
              jobs.slice(0, 3).map((job) => (
                <div key={job._id} className="flex-none sm:w-65 w-80 bg-white p-4 sm:p-6 rounded-lg border border-gray-200">
                  <div className="flex flex-wrap gap-6 sm:gap-2 mb-4">
                    <span className="bg-[#EAF1FF] border border-[#0033A1]/50 text-[#000000] text-xs font-medium px-2.5 py-2 rounded-md">{job.type}</span>
                    <span className="bg-[#EAF1FF] border border-[#0033A1]/50 text-[#000000] text-xs font-medium px-2.5 py-2 rounded-md">{job.location}</span>
                    <span className="bg-[#EAF1FF] border border-[#0033A1]/50 text-[#000000] text-xs font-medium px-2.5 py-2 rounded-md">{job.salary ? `$${job.salary}` : 'N/A'}</span>
                  </div>
                  <h3 className="font-bold text-lg text-gray-800 mb-1">{job.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{job.company}</p>
                  <div className="flex justify-between items-center">
                    <button className="bg-[#B3FE4A] text-[#0033A1] text-sm py-2 px-4 rounded-md transition duration-300">Apply</button>
                    <div className="flex items-center text-gray-500 text-sm">
                      <img className='w-5 h-5 mr-1' src="people.png" alt="" />
                      <span>{job.appliedCount || 0} Applied</span>
                    </div>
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
      <section className="sm:flex  justify-center items-center py-8  sm:py-16 ">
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

    {/* Testimonials Section */}
    <div className="py-12 sm:py-20 bg-white">
        {/* Testimonials Tag */}
        <div className="text-center mb-4">
          <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">Testimonials</span>
        </div>
        {/* Main Heading */}
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8 sm:mb-12">What People Say About Us.</h3>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 px-4 sm:px-8 lg:px-20">
          {/* Testimonial Cards */}
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((index) => (
            <div key={index} className="bg-white rounded-lg shadow-md border border-gray-200 p-4 sm:p-6 flex flex-col">
              <div className="mb-4 text-yellow-500">★★★★★</div>
              <p className="text-gray-700 text-xs sm:text-sm mb-4 flex-grow">
                {index === 1 && "calendar app has been a <span className='font-bold'>lifesaver!</span> I used to forget important events, but now I'm <span className='font-bold'>always on top of my schedule.</span>"}
                {index === 2 && "I love how <span className='font-bold'>user-friendly</span> this app is! It's so easy to add events and set reminders, and it's made my<span className='font-bold'> life so much more organized.</span>"}
                {index === 3 && "This app has <span className='font-bold'>saved me so much time and stress!</span> I used to constantly forget important dates, but now I can stay on top of everything. <span className='font-bold'>You should test it!</span>"}
                {index === 4 && "I've tried a lot of calendar apps, but this one is by far the best! It's so intuitive and customizable, and it has all the features I need. Game changer!"}
                {index === 5 && "I don't know how I ever lived without this app! It's made scheduling appointments and meetings a breeze, and I love how I can sync it across all my devices."}
                {index === 6 && "As someone with a busy schedule, this lifesaver! It's helped me stay organized everything, and I couldn't be happier wi"}
                {index === 7 && "ecommended this app to all my friends and colleagues! he best calendar app out there, and it's made managing chedule a breeze"}
                {index === 8 && "This app is so simple yet so powerful! I love how I can easily add events and see my entire schedule at a glance."}
                {index === 9 && "I'm not the most organized person, but this app has made it so easy for me to stay on top of things! I love how I can set reminders and get notifications, and it's really helped me."}
              </p>
              <div className="flex items-center">
                <img className="w-8 sm:w-10 h-8 sm:h-10 rounded-full mr-3 sm:mr-4" src="https://via.placeholder.com/150" alt="Avatar" />
                <div>
                  <p className="font-semibold text-gray-900 text-sm sm:text-base">
                    {index === 1 && "Sophie Moore"}
                    {index === 2 && "Sophie More"}
                    {index === 3 && "Adam Gwadyr"}
                    {index === 4 && "Annie Deway"}
                    {index === 5 && "Michel O Neill"}
                    {index === 6 && "Bard De Costa"}
                    {index === 7 && "Ella Moridin"}
                    {index === 8 && "Mary Cath"}
                    {index === 9 && "Johana Smith"}
                  </p>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    {index === 1 && "Head of marketing"}
                    {index === 2 && "CTO of Lambda"}
                    {index === 3 && "Entrepreneur"}
                    {index === 4 && "Designer"}
                    {index === 5 && "Head of Sales"}
                    {index === 6 && "Entrepreneur"}
                    {index === 7 && "Product designer"}
                    {index === 8 && "Solo-Entrepreneur"}
                    {index === 9 && "Founder of something cool"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    
  </>
}

export default Home;
