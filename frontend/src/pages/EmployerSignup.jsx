import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import PhoneInput, { isPossiblePhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import Select from 'react-select';
import imgLogo from '../assets/Logo.png';
import { toast } from 'react-toastify';

const industryOptions = [
    { value: 'Technology', label: 'Technology' },
    { value: 'Healthcare', label: 'Healthcare' },
    { value: 'Finance', label: 'Finance' },
    { value: 'Education', label: 'Education' },
    { value: 'Engineering', label: 'Engineering' },
    { value: 'Sales & Marketing', label: 'Sales & Marketing' },
    { value: 'Other', label: 'Other' }
];

function EmployerSignup() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [fullName, setFullName] = useState('');
    const [companyName, setCompanyName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [location, setLocation] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [selectedIndustries, setSelectedIndustries] = useState([]);
    const [otherIndustry, setOtherIndustry] = useState('');
    
    // New state variables for additional employer fields
    const [companySize, setCompanySize] = useState('');
    const [companyType, setCompanyType] = useState('');

    const [budgetMin, setBudgetMin] = useState('');
    const [budgetMax, setBudgetMax] = useState('');
    const [employmentTypePreference, setEmploymentTypePreference] = useState('');
    const [experienceLevelPreference, setExperienceLevelPreference] = useState('');
    const [availabilityPreference, setAvailabilityPreference] = useState('');
    
    const navigate = useNavigate(); // Initialize navigate hook
    // Add loading state
    const [loading, setLoading] = useState(false);

    const validatePhoneNumber = (number) => {
        if (!number) return false;
        return isPossiblePhoneNumber(number);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast.error('Passwords do not match.');
            return;
        }

        if (!validatePhoneNumber(phoneNumber)) {
            toast.error('Please enter a valid phone number.');
            return;
        }

        let finalIndustries = selectedIndustries.map(opt => opt.value);
        if (finalIndustries.includes('Other') && otherIndustry) {
            // Replace 'Other' with the custom value, avoiding duplicates
            const otherIndex = finalIndustries.indexOf('Other');
            finalIndustries.splice(otherIndex, 1, otherIndustry);
        }
        // Remove 'Other' if the text input is empty
        finalIndustries = finalIndustries.filter(i => i !== 'Other');


        try {
            setLoading(true);
            const requestBody = {
                email,
                password,
                role: 'employer',
                fullName,
                location,
                phone: phoneNumber,
                industry: finalIndustries[0] || 'Other', // Send first industry as string
            };
            console.log('Sending registration request with payload:', requestBody);

            const response = await fetch('http://localhost:3000/api/v1/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestBody),
            });

            const data = await response.json();

            if (response.ok) {  
                console.log('Registration successful:', data);
                localStorage.setItem('jwtToken', data.token);
                toast.success('Registration successful! Please check your email to verify your account before logging in.');
                navigate('/Login');
            } else {
                console.error('Registration failed:', data);
                toast.error(data.message || data.error || 'Registration failed. Please try again.');
            }
        } catch (err) {
            console.error('Error during registration:', err);
            toast.error('An unexpected error occurred. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className='flex justify-around pt-5 items-center bg-gradient-to-t from-[#0033A1]/10 to-[#0033A1]/10'>
                <div>
                    <Link to="/Home"><img className='w-[100px]' src={imgLogo} alt="OIM ONU Migration Logo" /></Link>
                </div>
                <div>
                    <ul className='flex text-lg gap-7 mt-3 text-gray-700'>
                        <Link to="/Home"><li className=''>Home</li></Link>
                        <Link to="/Pricing"><li className=''>Pricing</li></Link>
                        <Link to="/About"><li className=''>About</li></Link>
                        <Link to="/Contact"><li className=''>Contact</li></Link>
                    </ul>
                </div>
                <div>
                    <button onClick={() => navigate('/login')} className='bg-[#0033A1] hover:bg-[#0033A1]/90 transition duration-200 px-8 py-2 text-base text-white rounded-lg '>Login</button>
                    <button onClick={() => navigate('/Hire')} className='bg-[#B3FE4A] hover:bg-[#B3FE4A]/90 transition duration-200 px-8 text-black py-2 text-base ml-3 rounded-lg ' >Register</button>
                </div>
            </div>
            <div className="min-h-screen flex pt-20 pb-20 items-center justify-center bg-gradient-to-b from-[#0033A1]/10 to-white">
                <div className="bg-white rounded-3xl border border-[#0033A1]/30 shadow-md w-full max-w-2xl mx-4 px-2 md:px-0">
                    <div className="pt-10 pb-2 px-8 text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-1">Employer Sign Up</h2>
                        <p className="text-gray-700 text-sm">Create an account to start finding top talent.</p>
                    </div>
                    <div className="px-8 pb-8 pt-2">
                        {loading ? <EmployerSignupSkeleton /> : (
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            {/* Company Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 21V7a2 2 0 012-2h2a2 2 0 012 2v14M13 21V3a2 2 0 012-2h2a2 2 0 012 2v18" />
                                        </svg>
                                    </span>
                                    <input
                                        type="text"
                                        placeholder="Company Name"
                                        className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            {/* Email Address */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15A2.25 2.25 0 002.25 6.75m19.5 0v.243a2.25 2.25 0 01-.876 1.797l-7.5 5.625a2.25 2.25 0 01-2.748 0l-7.5-5.625A2.25 2.25 0 012.25 6.993V6.75" />
                                        </svg>
                                    </span>
                                                                            <input
                                            type="email"
                                            placeholder="Email Address"
                                            className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                </div>
                            </div>
                            {/* Phone Number */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                                <PhoneInput
                                    placeholder="Enter phone number"
                                    value={phoneNumber}
                                    onChange={setPhoneNumber}
                                    className="w-full pr-10 pl-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900"
                                    defaultCountry="SO"
                                    required
                                />

                                <p className="text-xs text-gray-500 mt-2">Select your country code and enter your phone number.</p>
                            </div>
                            {/* Location */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Location *</label>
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
                                        className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900 appearance-none"
                                        required
                                    >
                                        <option value="">Select Location</option>
                                        <option value="Somalia">Somalia</option>
                                        <option value="Kenya">Kenya</option>
                                        <option value="Global">Global</option>
                                    </select>
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                        </svg>
                                    </span>
                                </div>
                                <p className="text-xs text-gray-500 mt-2">Please select your location</p>
                            </div>
                            {/* Industry */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Industry *</label>
                                <Select
                                    isMulti
                                    options={industryOptions}
                                    className="basic-multi-select"
                                    classNamePrefix="select"
                                    onChange={setSelectedIndustries}
                                    value={selectedIndustries}
                                    placeholder="Select industries..."
                                    required
                                />
                                {selectedIndustries.some(opt => opt.value === 'Other') && (
                                    <div className="mt-3">
                                        <input
                                            type="text"
                                            placeholder="Please specify your industry"
                                            className="w-full pl-3 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900"
                                            value={otherIndustry}
                                            onChange={(e) => setOtherIndustry(e.target.value)}
                                            required={selectedIndustries.some(opt => opt.value === 'Other')}
                                        />
                                    </div>
                                )}
                            </div>
                            {/* Company Size */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Company Size *</label>
                                <select
                                    value={companySize}
                                    onChange={(e) => setCompanySize(e.target.value)}
                                    className="w-full pl-3 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900"
                                    required
                                >
                                    <option value="">Select Company Size</option>
                                    <option value="1-10">1-10 employees</option>
                                    <option value="11-50">11-50 employees</option>
                                    <option value="51-200">51-200 employees</option>
                                    <option value="201-500">201-500 employees</option>
                                    <option value="500+">500+ employees</option>
                                </select>
                            </div>

                            {/* Company Type */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Company Type *</label>
                                <select
                                    value={companyType}
                                    onChange={(e) => setCompanyType(e.target.value)}
                                    className="w-full pl-3 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900"
                                    required
                                >
                                    <option value="">Select Company Type</option>
                                    <option value="Startup">Startup</option>
                                    <option value="SME">SME</option>
                                    <option value="Corporation">Corporation</option>
                                    <option value="Government">Government</option>
                                    <option value="NGO">NGO</option>
                                </select>
                            </div>

                    

                            {/* Budget Range */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Expected Budget Range (Yearly) *</label>
                                <div className="flex gap-2">
                                    <input
                                        type="number"
                                        placeholder="Min"
                                        className="w-1/2 pl-3 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900"
                                        value={budgetMin}
                                        onChange={(e) => setBudgetMin(e.target.value)}
                                        required
                                    />
                                    <input
                                        type="number"
                                        placeholder="Max"
                                        className="w-1/2 pl-3 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900"
                                        value={budgetMax}
                                        onChange={(e) => setBudgetMax(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Employment Type Preference */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Employment Type *</label>
                                <select
                                    value={employmentTypePreference}
                                    onChange={(e) => setEmploymentTypePreference(e.target.value)}
                                    className="w-full pl-3 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900"
                                    required
                                >
                                    <option value="">Select Employment Type</option>
                                    <option value="Full-time">Full-time</option>
                                    <option value="Part-time">Part-time</option>
                                    <option value="Contract">Contract</option>
                                    <option value="Freelance">Freelance</option>
                                </select>
                            </div>

                            {/* Experience Level Preference */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Experience Level *</label>
                                <select
                                    value={experienceLevelPreference}
                                    onChange={(e) => setExperienceLevelPreference(e.target.value)}
                                    className="w-full pl-3 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900"
                                    required
                                >
                                    <option value="">Select Experience Level</option>
                                    <option value="Entry">Entry Level</option>
                                    <option value="Mid">Mid Level</option>
                                    <option value="Senior">Senior Level</option>
                                    <option value="Expert">Expert Level</option>
                                </select>
                            </div>

                            {/* Availability Preference */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">When do you need the talent? *</label>
                                <select
                                    value={availabilityPreference}
                                    onChange={(e) => setAvailabilityPreference(e.target.value)}
                                    className="w-full pl-3 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900"
                                    required
                                >
                                    <option value="">Select Availability</option>
                                    <option value="Immediate">Immediate</option>
                                    <option value="1-2 Weeks">1-2 Weeks</option>
                                    <option value="2-4 Weeks">2-4 Weeks</option>
                                    <option value="More than 4 Weeks">More than 4 Weeks</option>
                                </select>
                            </div>

                            {/* Passwords */}
                            <div className="flex flex-col md:flex-row gap-4">
                                <div className="w-full">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Password *</label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            placeholder="********"
                                            className="w-full pr-10 pl-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900"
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
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password *</label>
                                    <div className="relative">
                                        <input
                                            type={showConfirm ? "text" : "password"}
                                            placeholder="********"
                                            className="w-full pr-10 pl-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A1] text-gray-900"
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
                            <button type="submit" className="w-full bg-[#0033A1] text-white font-normal rounded-md py-3 mt-2 hover:bg-[#0033A1]/90 transition text-base">Create Account</button>
                        </form>
                        )}
                        <div className="text-center text-xs text-gray-500 mt-4">
                            Already have an account? <a href="/login" className="text-[#0033A1] font-semibold hover:underline">Login</a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

// Skeleton Loader Component
function EmployerSignupSkeleton() {
    return (
        <div className="animate-pulse">
            {/* Skeleton for each form field */}
            {[...Array(13)].map((_, idx) => (
                <div key={idx} className="mb-6">
                    <div className="h-4 w-32 bg-gray-200 rounded mb-2" />
                    <div className="h-12 w-full bg-gray-100 rounded" />
                </div>
            ))}
            {/* Skeleton for button */}
            <div className="h-12 w-full bg-gray-300 rounded mt-2" />
        </div>
    );
}

export default EmployerSignup;