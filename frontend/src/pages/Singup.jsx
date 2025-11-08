import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; 
import PhoneInput, { isPossiblePhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import Select from 'react-select';
import imgLogo from '../assets/Logo.png';
import { toast } from 'react-toastify';

const skillOptions = [
    { value: 'React', label: 'React' },
    { value: 'Node.js', label: 'Node.js' },
    { value: 'UI/UX Design', label: 'UI/UX Design' },
    { value: 'JavaScript', label: 'JavaScript' },
    { value: 'Python', label: 'Python' },
    { value: 'Project Management', label: 'Project Management' },
    { value: 'Other', label: 'Other' },
];

function Singup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [selectedSkills, setSelectedSkills] = useState([]);
    const [otherSkill, setOtherSkill] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [experience, setExperience] = useState('0'); // Default to 0 years
    const [location, setLocation] = useState('Somalia'); // Default location
    
    // New state variables for additional talent fields
    const [expectedSalary, setExpectedSalary] = useState('');
    const [employmentType, setEmploymentType] = useState('');
    const [languages, setLanguages] = useState([]);
    const [educationLevel, setEducationLevel] = useState('');
    const [availability, setAvailability] = useState('');
    const [workPreferences, setWorkPreferences] = useState({
        remoteWork: true,
        travelWillingness: false,
        relocationWillingness: false
    });
    
  const navigate = useNavigate();

    // Helper function to validate phone number format
    const validatePhoneNumber = (number) => {
        if (!number) return false;
        return isPossiblePhoneNumber(number);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate passwords match
        if (password !== confirmPassword) {
            toast.error('Passwords do not match.');
            return;
        }

        // Validate phone number
        if (!validatePhoneNumber(phoneNumber)) {
            toast.error('Please enter a valid phone number (e.g., +1234567890 or 0712345678).');
            return;
        }

        let skillsArray = selectedSkills.map(skill => skill.value);

        if (skillsArray.includes('Other') && otherSkill) {
            const otherIndex = skillsArray.indexOf('Other');
            const otherSkillsArray = otherSkill.split(',').map(s => s.trim()).filter(Boolean);
            skillsArray.splice(otherIndex, 1, ...otherSkillsArray);
        } else {
            skillsArray = skillsArray.filter(skill => skill !== 'Other');
        }

        skillsArray = [...new Set(skillsArray)];

        try {
            // --- Step 1: Register the talent ---
            const registerResponse = await fetch('http://localhost:3000/api/v1/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email,
                    password,
                    fullName,
                    role: 'talent',
                    phone: phoneNumber,
                    location: location,
                    skills: skillsArray,
                    experience: parseInt(experience, 10)
                }),
            });

            const registerData = await registerResponse.json();

            if (registerResponse.ok) {
                toast.success('Registration successful! Please check your email to verify your account before logging in.');
                navigate('/Login');
                
            } else {
                toast.error(registerData.message || 'Registration failed. Please check your details.');
            }
        } catch (err) {
            toast.error('An unexpected error occurred. Please try again later.');
        }
    };

    return (
        <>
            <div className='flex justify-between pt-5 px-20 items-center bg-gradient-to-t from-[#0033A1]/10 to-[#0033A1]/10'>
          <div> 
                    <Link to="/Home"><img className='w-[100px]' src={imgLogo} alt="OIM ONU Migration Logo" /></Link>
          </div>
                <div className='flex'>
              <ul className='flex px-5 gap-7 mt-2 text-gray-700'>
                 <Link to="/Home"><li className='text-[#0033A1]'>Home</li></Link>
                  <Link to="/Pricing"><li className='text-[#0033A1]'>Pricing</li></Link>
                  <Link to="/Contact"><li className=''>Contact</li></Link>
              </ul>
              <div>
                        <button onClick={() => navigate('/login')} className='bg-[#0033A1] hover:bg-[#0033A1]/90 transition duration-200 px-8 py-2 text-base text-white rounded-lg'>Get Started</button>
              </div>
          </div>
      </div>
    <div className="min-h-screen pt-20 pb-20 flex items-center justify-center bg-gradient-to-b from-[#0033A1]/10 to-white">
      <div className="bg-white rounded-2xl border border-[#0033A1]/30 shadow-md p-8 w-full max-w-xl mx-4">
        <h2 className="text-3xl font-bold text-center mb-2">Talent Sign Up</h2>
        <p className="text-center text-gray-600 mb-6">Join our community of skilled professionals.</p>
                    {/* {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>} */}
                    <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a8.25 8.25 0 1115 0v.75a.75.75 0 01-.75.75h-13.5a.75.75 0 01-.75-.75v-.75z" />
                </svg>
              </span>
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1]"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required
                                />
            </div>
          </div>

                        {/* Phone Number */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                            <PhoneInput
                                placeholder="Enter phone number"
                                value={phoneNumber}
                                onChange={setPhoneNumber}
                                className="w-full pr-10 pl-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900"
                                defaultCountry="SO"
                            />
                            <p className="text-xs text-gray-500 mt-1">Enter your phone number with country code (e.g., +1 for US)</p>
                        </div>

          {/* Key Skills */}
          <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Key Skills</label>
              <Select
                  isMulti
                  options={skillOptions}
                  onChange={setSelectedSkills}
                  value={selectedSkills}
                  placeholder="e.g., React, Node.js, UI/UX Design"
              />
              {selectedSkills.some(opt => opt.value === 'Other') && (
                  <div className="mt-2">
                      <input
                          type="text"
                          placeholder="Please specify other skills (comma-separated)"
                          className="w-full pl-3 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900"
                          value={otherSkill}
                          onChange={(e) => setOtherSkill(e.target.value)}
                          required={selectedSkills.some(opt => opt.value === 'Other')}
                      />
                  </div>
              )}
              <p className="text-xs text-gray-500 mt-1">Select your skills. Choose 'Other' to add your own.</p>
          </div>

                        {/* Experience Level */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Years of Experience</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
                                    </svg>
                                </span>
                                <input
                                    type="number"
                                    min="0"
                                    max="50"
                                    placeholder="0"
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1]"
                                    value={experience}
                                    onChange={(e) => setExperience(e.target.value)}
                                    required
                                />
            </div>
                            <p className="text-xs text-gray-500 mt-1">Enter your years of professional experience</p>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </span>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1]"
                required
              >
                <option value="Somalia">Somalia</option>
                <option value="Kenya">Kenya</option>
                <option value="Global">Global</option>
              </select>
            </div>
          </div>

          {/* Expected Salary */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Expected Salary (Yearly)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              <input
                type="number"
                placeholder="e.g., 50000"
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1]"
                value={expectedSalary}
                onChange={(e) => setExpectedSalary(e.target.value)}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Enter your expected yearly salary</p>
          </div>

          {/* Employment Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Employment Type</label>
            <select
              value={employmentType}
              onChange={(e) => setEmploymentType(e.target.value)}
              className="w-full pl-3 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1]"
            >
              <option value="">Select Employment Type</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Freelance">Freelance</option>
            </select>
          </div>

          {/* Languages */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Languages</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {languages.map((language, idx) => (
                <span key={idx} className="bg-green-100 text-green-700 px-3 py-1 rounded-full flex items-center gap-1 text-xs">
                  {language}
                  <button type="button" className="ml-1 text-green-500 hover:text-red-500" onClick={() => setLanguages(languages.filter((_, i) => i !== idx))}>&times;</button>
                </span>
              ))}
            </div>
            <input
              type="text"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.target.value.trim()) {
                  if (!languages.includes(e.target.value.trim())) {
                    setLanguages([...languages, e.target.value.trim()]);
                  }
                  e.target.value = '';
                }
              }}
              placeholder="Type a language and press Enter"
              className="w-full pl-3 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1]"
            />
            <p className="text-xs text-gray-500 mt-1">Add languages you can speak/write</p>
          </div>

          {/* Education Level */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Education Level</label>
            <select
              value={educationLevel}
              onChange={(e) => setEducationLevel(e.target.value)}
              className="w-full pl-3 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1]"
            >
              <option value="">Select Education Level</option>
              <option value="High School">High School</option>
              <option value="Bachelor">Bachelor</option>
              <option value="Master">Master</option>
              <option value="PhD">PhD</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Availability */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Availability</label>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="w-full pl-3 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1]"
            >
              <option value="">Select Availability</option>
              <option value="Immediate">Immediate</option>
              <option value="1-2 Weeks">1-2 Weeks</option>
              <option value="2-4 Weeks">2-4 Weeks</option>
              <option value="More than 4 Weeks">More than 4 Weeks</option>
            </select>
          </div>

          {/* Work Preferences */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Work Preferences</label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={workPreferences.remoteWork}
                  onChange={(e) => setWorkPreferences({...workPreferences, remoteWork: e.target.checked})}
                  className="mr-2"
                />
                <span className="text-sm">Willing to work remotely</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={workPreferences.travelWillingness}
                  onChange={(e) => setWorkPreferences({...workPreferences, travelWillingness: e.target.checked})}
                  className="mr-2"
                />
                <span className="text-sm">Willing to travel</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={workPreferences.relocationWillingness}
                  onChange={(e) => setWorkPreferences({...workPreferences, relocationWillingness: e.target.checked})}
                  className="mr-2"
                />
                <span className="text-sm">Willing to relocate</span>
              </label>
            </div>
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15A2.25 2.25 0 002.25 6.75m19.5 0v.243a2.25 2.25 0 01-.876 1.797l-7.5 5.625a2.25 2.25 0 01-2.748 0l-7.5-5.625A2.25 2.25 0 012.25 6.993V6.75" />
                </svg>
              </span>
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1]"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
            </div>
          </div>

          {/* Passwords */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="********"
                                        className="w-full pr-10 pl-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1]"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                <button type="button" onClick={() => setShowPassword(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12s3.75-6.75 9.75-6.75S21.75 12 21.75 12s-3.75 6.75-9.75 6.75S2.25 12 2.25 12z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 002.25 12s3.75 6.75 9.75 6.75c1.727 0 3.36-.293 4.82-.797M21.75 12c-.512-1.276-1.246-2.626-2.193-3.877M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zm0 0l5.23 5.23m-16.46 0L8.25 12" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
              <div className="relative">
                                    <input
                                        type={showConfirm ? "text" : "password"}
                                        placeholder="********"
                                        className="w-full pr-10 pl-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1]"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                    />
                <button type="button" onClick={() => setShowConfirm(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showConfirm ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12s3.75-6.75 9.75-6.75S21.75 12 21.75 12s-3.75 6.75-9.75 6.75S2.25 12 2.25 12z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 002.25 12s3.75 6.75 9.75 6.75c1.727 0 3.36-.293 4.82-.797M21.75 12c-.512-1.276-1.246-2.626-2.193-3.877M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zm0 0l5.23 5.23m-16.46 0L8.25 12" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Create Account Button */} 
          
                        <button type="submit" className="w-full bg-[#0033A1] text-white font-semibold rounded-md py-3 mt-2 hover:bg-[#0033A1]/90 transition">Create Account</button>
        </form>
        <div className="text-center text-sm text-gray-500 mt-4">
          Already have an account? <a href="/login" className="text-[#0033A1] font-semibold hover:underline">Login</a>
        </div>
      </div>
    </div>
    </>
    );
}

export default Singup;