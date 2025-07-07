import React from 'react'

function Pricing() {

  const pricingPlans = [
    {
      name: 'Basic Talent',
      description: 'Ideal for individuals who need quick access to basic features.',
      price: '$29',
      features: [
        { text: 'Profile Listing', included: true },
        { text: 'Apply to 5 Jobs/Month', included: true },
        { text: 'Basic Support', included: true },
        { text: 'AI Resume Helper', included: false },
        { text: 'Priority Applications', included: false },
      ],
      buttonText: 'Choose Basic',
      popular: false,
      color: 'normal'
    },
    {
      name: 'Pro Talent',
      description: 'Ideal for individuals who need advanced features and tools for client work.',
      price: '$59',
      features: [
        { text: 'Featured Profile Listing', included: true },
        { text: 'Apply to Unlimited Jobs', included: true },
        { text: 'Priority Support', included: true },
        { text: 'AI Resume Helper', included: true },
        { text: 'Priority Applications', included: true },
      ],
      buttonText: 'Choose Pro',
      popular: true,
      color: 'blue'
    },
    {
      name: 'Employer Lite',
      description: 'Ideal for businesses who need personalized services and security for lar...',
      price: '$99',
      features: [
        { text: 'Post 3 Jobs/Month', included: true },
        { text: 'Access to Talent Database (Limited)', included: true },
        { text: 'Basic Applicant Tracking', included: true },
        { text: 'Company Profile', included: true },
        { text: 'AI Job Description Writer', included: false },
      ],
      buttonText: 'Choose Lite',
      popular: false,
      color: 'normal'
    },
    {
      name: 'Employer Pro',
      description: 'Ideal for businesses who need personalized services and security for lar...',
      price: '$249',
      features: [
        { text: 'Post Unlimited Jobs/Month', included: true },
        { text: 'Full Access to Talent Database', included: true },
        { text: 'Advanced Applicant Tracking', included: true },
        { text: 'Branded Company Profile', included: true },
        { text: 'AI Job Description Writer', included: true },
      ],
      buttonText: 'Choose Employer Pro',
      popular: false,
      color: 'normal'
    },
  ];

  const comparisonFeatures = [
    { name: 'Profile Listing', included: [true, true, true, true] },
    { name: 'Job Applications', included: [true, true, true, true] },
    { name: 'Support Level', included: [true, true, false, false] },
    { name: 'AI Tools', included: [false, true, false, true] },
    { name: 'Database Access', included: [false, false, true, true] },
  ];

  return (
    <div className="container mx-auto py-6 sm:py-10 px-4 sm:px-6 bg-white">
      {/* Pricing Section Header */}
      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">Pricing That Matches <span className='text-blue-500'>Your<br /> Hiring Needs</span></h2>
        <p className="text-xs sm:text-sm text-gray-600">Choose the plan that's right for you and your business.</p>
      </div>

      <div className="flex flex-col sm:flex-row flex-wrap justify-center items-stretch mb-20 sm:mb-40 gap-4 sm:gap-8">
        {pricingPlans.map((plan, index) => (
          <div key={index} className={`border ${plan.color === 'blue' ? 'border-[#0033A1]' : 'border-gray-200'} rounded-lg p-4 sm:p-6 w-full sm:max-w-sm ${plan.color === 'blue' ? 'bg-[#0033A1] text-white' : 'bg-white text-gray-900'} shadow-sm flex flex-col justify-between flex-1 min-w-[280px] ${plan.popular ? 'relative shadow-lg' : ''}`}>
            {plan.popular && (
              <span className="absolute top-0 right-0 bg-[#B3FE4A] text-[#0033A1] text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">Popular</span>
            )}
            {/* Header Section */}
            <div className={`mb-4 sm:mb-6 ${plan.popular ? 'mt-4' : ''}`}>
              <h3 className="text-lg sm:text-xl font-semibold mb-1">{plan.name}</h3>
              <p className={`text-xs sm:text-sm ${plan.color === 'blue' ? 'text-blue-200' : 'text-gray-600'}`}>{plan.description}</p>
            </div>

            {/* Price Section */}
            <div className="mb-4 sm:mb-6">
              <span className="text-3xl sm:text-4xl font-bold">{plan.price}</span>
              <span className={`text-sm sm:text-base ${plan.color === 'blue' ? 'text-blue-200' : 'text-gray-600'}`}> / Month</span>
            </div>

            {/* Features List */}
            <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8 flex-grow">
              {plan.features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-center">
                  {feature.included ? (
                    <svg className={`w-4 sm:w-5 h-4 sm:h-5 mr-2 flex-shrink-0 ${plan.color === 'blue' ? 'text-green-400' : 'text-green-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  ) : (
                    <svg className="w-4 sm:w-5 h-4 sm:h-5 text-gray-400 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                  )}
                  <span className={`text-sm sm:text-base ${feature.included ? (plan.color === 'blue' ? 'text-white' : 'text-gray-700') : 'text-gray-500'}`}>{feature.text}</span>
                </li>
              ))}
            </ul>

            {/* Button */}
            <button className={`w-full font-semibold py-2 sm:py-3 rounded-lg transition duration-300 flex items-center justify-center gap-2 text-sm sm:text-base ${plan.color === 'blue' ? 'bg-[#B3FE4A] hover:bg-[#B3FE4A]/90 text-[#0033A1]' : 'border border-[#0033A1] text-[#0033A1] hover:bg-[#0033A1]/10'}`}>
              {plan.buttonText}
              <svg className="w-4 sm:w-5 h-4 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </button>
          </div>
        ))}
      </div>
       {/* Section below Pricing Cards */}
       <div className="mt-12">
         {/* Add content for the new section here */}
       </div>
      {/* Feature Comparison Table */}
      <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-8 sm:mb-12">
        <h3 className="text-xl sm:text-2xl font-bold text-[#0033A1] text-center mb-6 sm:mb-8">Feature Comparison</h3>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Feature</th>
                {pricingPlans.map((plan, index) => (
                  <th key={index} scope="col" className="px-3 sm:px-6 py-2 sm:py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">{plan.name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {comparisonFeatures.map((feature, featureIndex) => (
                <tr key={featureIndex}>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm font-medium text-gray-900">{feature.name}</td>
                  {feature.included.map((included, index) => (
                    <td key={index} className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-500 text-center">
                      {included ? (
                        <img className='w-4 sm:w-5 h-4 sm:h-5 mx-auto' src="Data SVG.png" alt="" />
                      ) : (
                        <img className='w-4 sm:w-5 h-4 sm:h-5 mx-auto' src="Data SVG1.png" alt="" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
         <p className="mt-4 sm:mt-6 text-xs sm:text-sm text-gray-600 text-center">Talent Glow offers more advanced features and better value compared to competitors. We focus on quality matches and a seamless user experience.</p>
      </div>
      {/* Trusted & Secure Payments Section */}
      <div className="text-center mt-12 sm:mt-16">
        <h3 className="text-xl sm:text-2xl font-bold text-[#0033A1] mb-6 sm:mb-8">Trusted & Secure Payments</h3>
        <div className="flex flex-row sm:flex-row justify-center items-center gap-6 sm:gap-8 mb-4 sm:mb-6">
          {/* Payment Icons */}
          <div className="flex flex-col items-center">
            <img src="SVG.png" alt="" className='w-10 sm:w-12 h-10 sm:h-12 mb-2' />
            <span className="text-xs sm:text-sm text-gray-700">Stripe</span>
          </div>
          <div className="flex flex-col items-center">
            <img src="SVG (1).png" alt="" className='w-10 sm:w-12 h-10 sm:h-12 mb-2' />
            <span className="text-xs sm:text-sm text-gray-700">M-Pesa</span>
          </div>
          <div className="flex flex-col items-center">
            <img src="SVG (2).png" alt="" className='w-10 sm:w-12 h-10 sm:h-12 mb-2' />
            <span className="text-xs sm:text-sm text-gray-700">Zaad</span>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-gray-600 mb-2">We partner with leading payment providers to ensure your transactions are safe. More options coming soon!</p>
        <p className="text-xs text-gray-500">This site uses localStorage for data persistence during development. For production, we recommend integrating a secure backend like Supabase and a payment processor like Stripe.</p>
      </div>
      {/* Section below Trusted & Secure Payments */}
      <div className="mt-12">
        {/* Add content for the new section here */}
      </div>
    </div>
  )
}

export default Pricing