import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaArrowLeft, FaFacebook, FaTwitter, FaLinkedin, FaBriefcase, FaClock, FaGraduationCap, FaCalendarAlt, FaBook, FaMoneyBillAlt, FaTransgenderAlt, FaMapMarkerAlt } from 'react-icons/fa';

function JobProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('jwtToken');
    axios.get(`http://localhost:3000/api/v1/jobs/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      setJob(res.data.data.data || res.data.data); // handle both possible structures
      setLoading(false);
    })
    .catch(() => {
      setError("Job not found or error fetching job.");
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (error || !job) return <div className="min-h-screen flex items-center justify-center text-red-500">{error || "Job not found"}</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Header */}
      <header className="flex items-center gap-3 mb-8">
        <Link to="/Talentpro">
          <i className="fa-solid bg-white w-10 h-10 text-2xl text-center pt-2 rounded-full fa-chevron-left"></i>
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">{job.title || job.jobTitle || "Job Details"}</h1>
      </header>
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Column - Job Details */}
        <div className="flex-1 bg-white p-8 rounded-lg shadow-md">
          {/* Company and Job Title Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <img src="Company Icon.png" alt="" />
                <span className="text-gray-600 font-semibold">{job.companyName || job.employerId?.companyName || "Company"}</span>
              </div>
              <span className="text-gray-500 text-sm">{job.location}</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{job.title || job.jobTitle}</h2>
            <div className="flex space-x-4 mb-4">
              <span className="bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded-full">{job.employmentType || job.type}</span>
              <span className="bg-green-100 text-green-800 text-sm font-medium px-2.5 py-0.5 rounded-full">{job.level}</span>
              <span className="bg-purple-100 text-purple-800 text-sm font-medium px-2.5 py-0.5 rounded-full">{Array.isArray(job.requiredSkills) ? job.requiredSkills[0] : job.skill}</span>
            </div>
            <div className="flex items-center justify-between text-gray-600 text-sm mb-4">
              <div className="flex space-x-4">
                <span>Posted: {job.createdAt ? new Date(job.createdAt).toLocaleDateString() : "-"}</span>
                <span>Applicants: {job.applicantsCount || "-"}</span>
                <span>Openings: {job.openings || job.vacancies || "-"}</span>
              </div>
              <div className="flex space-x-2">
                <button className="bg-lime-500 text-white px-6 py-2 rounded-lg font-semibold">Apply now</button>
                <button className="bg-blue-100 text-blue-600 px-3 py-2 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          {/* Job Description */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Job Description</h3>
            <p className="text-gray-700 leading-relaxed">{job.description}</p>
          </div>
          {/* Responsibility */}
          {job.responsibilities && Array.isArray(job.responsibilities) && (
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Responsibility</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                {job.responsibilities.map((item, idx) => <li key={idx}>{item}</li>)}
              </ul>
            </div>
          )}
          {/* Qualifications */}
          {job.qualifications && Array.isArray(job.qualifications) && (
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Qualifications</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                {job.qualifications.map((item, idx) => <li key={idx}>{item}</li>)}
              </ul>
            </div>
          )}
          {/* Share Job */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Share Job :</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-blue-700 hover:text-blue-900"><i className="fab fa-facebook" /></a>
              <a href="#" className="text-blue-400 hover:text-blue-600"><i className="fab fa-twitter" /></a>
              <a href="#" className="text-blue-800 hover:text-blue-900"><i className="fab fa-linkedin" /></a>
            </div>
          </div>
        </div>
        {/* Right Column - Job Overview and Message Form */}
        <div className="w-full lg:w-75 flex-shrink-0">
          <div className="bg-white p-8  rounded-lg shadow-md mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Job Overview</h3>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-center">
                <span className="mr-3 text-lg">🏷️</span>
                <div>
                  <div className="font-semibold text-sm">Job Title</div>
                  <div className="text-md">{job.title || job.jobTitle}</div>
                </div>
              </li>
              <li className="flex items-center">
                <span className="mr-3 text-lg">⏰</span>
                <div>
                  <div className="font-semibold text-sm">Job Type</div>
                  <div className="text-md">{job.employmentType || job.type}</div>
                </div>
              </li>
              <li className="flex items-center">
                <span className="mr-3 text-lg">🎓</span>
                <div>
                  <div className="font-semibold text-sm">Experience</div>
                  <div className="text-md">{job.experience}</div>
                </div>
              </li>
              <li className="flex items-center">
                <span className="mr-3 text-lg">💰</span>
                <div>
                  <div className="font-semibold text-sm">Offered Salary</div>
                  <div className="text-md">{job.budget ? `$${job.budget}` : ''}</div>
                </div>
              </li>
              <li className="flex items-center">
                <span className="mr-3 text-lg">📍</span>
                <div>
                  <div className="font-semibold text-sm">Location</div>
                  <div className="text-md">{job.location}</div>
                </div>
              </li>
            </ul>
            {/* Map Placeholder */}
            <div className="mt-6 border rounded-lg overflow-hidden">
              <img src="Container.png" alt="World Map" className="w-full h-auto" />
            </div>
          </div>
          {/* Send Us Message Form */}
          <div className="bg-gradient-to-b from-[#e0e7ff] to-[#ffff] p-8 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Send Us Message</h3>
            <form className="space-y-4">
              <div>
                <label htmlFor="fullName" className="sr-only">Full Name</label>
                <input type="text" id="fullName" placeholder="Full Name" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label htmlFor="emailAddress" className="sr-only">Email Address</label>
                <input type="email" id="emailAddress" placeholder="Email Address" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label htmlFor="phoneNumber" className="sr-only">Phone Number</label>
                <input type="tel" id="phoneNumber" placeholder="Phone Number" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label htmlFor="yourMessage" className="sr-only">Your Message</label>
                <textarea id="yourMessage" rows="4" placeholder="Your Message" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-full font-semibold hover:bg-blue-700 transition duration-300">Send Message</button>
            </form>
          </div>
        </div>
      </div>
      {/* Footer / Top Opportunities */}
      <footer className="mt-8 text-center text-gray-500 text-sm">
        <button className="border-2 text-black px-6 py-3 rounded-full font-semibol hover:bg-gray-50">TOP OPPORTUNITIES</button>
      </footer>
    </div>
  );
}

export default JobProfile;