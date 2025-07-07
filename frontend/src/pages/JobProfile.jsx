import React from 'react'
import { FaArrowLeft, FaFacebook, FaTwitter, FaLinkedin, FaBriefcase, FaClock, FaGraduationCap, FaCalendarAlt, FaBook, FaMoneyBillAlt, FaTransgenderAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';

function JobProfile() {
  const NAvigate = useNavigate
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Header */}
      <header className="flex items-center gap-3 mb-8">
      <Link to="/Reccoment"><i className="fa-solid bg-white w-10 h-10 text-2xl text-center pt-2 rounded-full fa-chevron-left"></i></Link>
        <h1 className="text-2xl font-bold text-gray-800">Data Science Consultant</h1>
      </header>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Column - Job Details */}
        <div className="flex-1 bg-white p-8 rounded-lg shadow-md">
          {/* Company and Job Title Section */} 
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
              <img src="Company Icon.png" alt="" />
                <span className="text-gray-600 font-semibold">Chris Co.</span>
              </div>
              <span className="text-gray-500 text-sm">Mogadishu, Somalia</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Data Science Consultant</h2>
            <div className="flex space-x-4 mb-4">
              <span className="bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded-full">Full-Time</span>
              <span className="bg-green-100 text-green-800 text-sm font-medium px-2.5 py-0.5 rounded-full">Expert</span>
              <span className="bg-purple-100 text-purple-800 text-sm font-medium px-2.5 py-0.5 rounded-full">Adobe XD</span>
            </div>
            <div className="flex items-center justify-between text-gray-600 text-sm mb-4">
              <div className="flex space-x-4">
                <span>Posted: 4 days ago</span>
                <span>Applicants: 1,877</span>
                <span>Openings: 1000</span>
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
            <p className="text-gray-700 leading-relaxed">
              As a Data Science Consultant at Recruit, you will play a crucial role in helping clients unlock the value of their data. You'll collaborate with cross-functional teams, including business stakeholders, data engineers, and analysts, to develop data-driven strategies, build predictive models, and provide actionable insights. We're looking for someone with strong analytical skills, experience in statistical modeling, and a passion for solving complex business problems using data.
            </p>
          </div>

          {/* Responsibility */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Responsibility</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Collaborate with clients to understand their business objectives and identify data-driven opportunities.</li>
              <li>Analyze and interpret complex datasets to extract meaningful insights and trends that inform business strategies.</li>
              <li>Develop, deploy, and optimize machine learning models to solve specific business challenges.</li>
              <li>Provide actionable recommendations to stakeholders based on your analysis and data modeling efforts.</li>
              <li>Design and execute experiments (A/B testing, hypothesis testing) to improve decision-making processes.</li>
              <li>Visualize data and results using tools like Tableau, Power BI, or other data visualization platforms.</li>
              <li>Stay current with the latest developments in data science, machine learning, and AI technologies, and apply them to client projects.</li>
              <li>Mentor junior team members and contribute to fostering a data-driven culture within the organization.</li>
            </ul>
          </div>

          {/* Qualifications */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Qualifications</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>3+ years of experience in data science, analytics, or a similar role, with a proven track record of delivering insights and recommendations.</li>
              <li>Strong proficiency in Python, R, SQL, or other programming languages used for data analysis and machine learning.</li>
              <li>Experience with machine learning algorithms, statistical modeling, and data preprocessing.</li>
              <li>Familiarity with big data technologies such as Hadoop, Spark, or cloud platforms like AWS, Azure, or Google Cloud.</li>
              <li>Excellent problem-solving skills and the ability to communicate complex findings in a clear and concise manner to both technical and non-technical stakeholders.</li>
              <li>Strong data visualization skills using tools like Tableau, Power BI, or similar platforms.</li>
              <li>Experience with data wrangling, data mining, and working with large datasets.</li>
              <li>A degree in data science, computer science, statistics, or a related field. Advanced degree is a plus.</li>
            </ul>
          </div>

          {/* Share Job */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Share Job :</h3>
            <div className="flex space-x-4">
              {/* Social media icons - Placeholder for now */}
              <a href="#" className="text-blue-700 hover:text-blue-900"><FaFacebook size={24} /></a>
              <a href="#" className="text-blue-400 hover:text-blue-600"><FaTwitter size={24} /></a>
              <a href="#" className="text-blue-800 hover:text-blue-900"><FaLinkedin size={24} /></a>
            </div>
          </div>
        </div>

        {/* Right Column - Job Overview and Message Form */}
        <div className="w-full lg:w-75 flex-shrink-0">
          <div className="bg-white p-8  rounded-lg shadow-md mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Job Overview</h3>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-center">
                <FaBriefcase className="mr-3 text-lg" />
                <div>
                  <div className="font-semibold text-sm">Job Title</div>
                  <div className="text-md">Data Science Consultant</div>
                </div>
              </li>
              <li className="flex items-center">
                <FaClock className="mr-3 text-lg" />
                <div>
                  <div className="font-semibold text-sm">Job Type</div>
                  <div className="text-md">Full-Time</div>
                </div>
              </li>
              <li className="flex items-center">
                <FaGraduationCap className="mr-3 text-lg" />
                <div>
                  <div className="font-semibold text-sm">Experience</div>
                  <div className="text-md">Data Science</div>
                </div>
              </li>
              <li className="flex items-center">
                <FaCalendarAlt className="mr-3 text-lg" />
                <div>
                  <div className="font-semibold text-sm">Experience</div>
                  <div className="text-md">2 Years</div>
                </div>
              </li>
              <li className="flex items-center">
                <FaBook className="mr-3 text-lg" />
                <div>
                  <div className="font-semibold text-sm">Degree</div>
                  <div className="text-md">Master</div>
                </div>
              </li>
              <li className="flex items-center">
                <FaMoneyBillAlt className="mr-3 text-lg" />
                <div>
                  <div className="font-semibold text-sm">Offered Salary</div>
                  <div className="text-md">$40000 - $42000</div>
                </div>
              </li>
              <li className="flex items-center">
                <FaTransgenderAlt className="mr-3 text-lg" />
                <div>
                  <div className="font-semibold text-sm">Gender</div>
                  <div className="text-md">All</div>
                </div>
              </li>
              <li className="flex items-center">
                <FaMapMarkerAlt className="mr-3 text-lg" />
                <div>
                  <div className="font-semibold text-sm">Location</div>
                  <div className="text-md"></div>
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
  )
}

export default JobProfile