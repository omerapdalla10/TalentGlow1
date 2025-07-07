import React, { useState, useEffect } from 'react'

function MatchedTlent() {
    // Sample talent data (replace with your actual data source)
    const allTalents = [
        {
            id: 1,
            image: '/images/image1.png',
            name: 'Aysha Abdi',
            title: 'Lead UI/UX Designer',
            experience: '4 Yrs Exp',
            skills: ['Figma', 'UI/UX Design', 'Adobe XD'],
        },
        {
            id: 2,
            image: '/images/image2.png',
            name: 'Aysha Abdi',
            title: 'Lead UI/UX Designer',
            experience: '4 Yrs Exp',
            skills: ['Figma', 'UI/UX Design', 'Adobe XD'],

        },
         {
            id: 3,
            image: '/images/image3.png',
            name: 'Aysha Abdi',
            title: 'Lead UI/UX Designer',
            experience: '4 Yrs Exp',
            skills: ['Figma', 'UI/UX Design', 'Adobe XD'],

        },
         {
            id: 4,
            image: '/images/image4.png',
            name: 'Aysha Abdi',
            title: 'Lead UI/UX Designer',
            experience: '4 Yrs Exp',
            skills: ['Figma', 'UI/UX Design', 'Adobe XD'],

        },
         {
            id: 5,
            image: '/images/image5.png',
            name: 'Aysha Abdi',
            title: 'Lead UI/UX Designer',
            experience: '4 Yrs Exp',
            skills: ['Figma', 'UI/UX Design', 'Adobe XD'],

        },
         {
            id: 6,
            image: '/images/image6.png',
            name: 'Aysha Abdi',
            title: 'Lead UI/UX Designer',
            experience: '4 Yrs Exp',
            skills: ['Figma', 'UI/UX Design', 'Adobe XD'],

        },
         {
            id: 7,
            image: '/images/image7.png',
            name: 'Aysha Abdi',
            title: 'Lead UI/UX Designer',
            experience: '4 Yrs Exp',
            skills: ['Figma', 'UI/UX Design', 'Adobe XD'],

        },
         {
            id: 8,
            image: '/images/image8.png',
            name: 'Aysha Abdi',
            title: 'Lead UI/UX Designer',
            experience: '4 Yrs Exp',
            skills: ['Figma', 'UI/UX Design', 'Adobe XD'],

        },
         {
            id: 9,
            image: '/images/image9.png',
            name: 'Aysha Abdi',
            title: 'Lead UI/UX Designer',
            experience: '4 Yrs Exp',
            skills: ['Figma', 'UI/UX Design', 'Adobe XD'],


        },
         {
            id: 10,
            image: '/images/image10.png',
            name: 'Aysha Abdi',
            title: 'Lead UI/UX Designer',
            experience: '4 Yrs Exp',
            skills: ['Figma', 'UI/UX Design', 'Adobe XD'],

        },
         {
            id: 11,
            image: '/images/image11.png',
            name: 'Aysha Abdi',
            title: 'Lead UI/UX Designer',
            experience: '4 Yrs Exp',
            skills: ['Figma', 'UI/UX Design', 'Adobe XD'],

        },
         {
            id: 12,
            image: '/images/image12.png',
            name: 'Aysha Abdi',
            title: 'Lead UI/UX Designer',
            experience: '4 Yrs Exp',
            skills: ['Figma', 'UI/UX Design', 'Adobe XD'],

        },

    ];

    const [searchTerm, setSearchTerm] = useState('');
    const [skillTerm, setSkillTerm] = useState('');
    const [filteredTalents, setFilteredTalents] = useState(allTalents);

    useEffect(() => {
        const results = allTalents.filter(talent =>
            (talent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            talent.title.toLowerCase().includes(searchTerm.toLowerCase())) &&
            (skillTerm === '' || talent.skills.some(skill => skill.toLowerCase().includes(skillTerm.toLowerCase())))
        );
        setFilteredTalents(results);
    }, [searchTerm, skillTerm]);

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };

     const handleSkillChange = (event) => {
        setSkillTerm(event.target.value);
    };

    return (
        <div className="matched-talents-container bg-gradient-to-b from-[#e0e7ff] to-[#c3daff] px-10 py-8 font-sans min-h-screen">
            {/* Header */}
            <div className="header mb-7 text-blue-800">
                <h1 className="page-title text-2xl font-bold">Matched Talents</h1>
            </div>

            {/* Filter Section */}
            <div className="filter-section flex items-center justify-between mb-7 gap-4">
                {/* Search by Name/Role */}
                <div className="search-name flex-grow">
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
                <div className="filter-skill flex-grow">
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

                {/* Apply Filters Button */}
                <div className="apply-filters mt-7">
                    <button className="bg-[#a7ff83] text-gray-800 font-bold py-3 px-6 rounded-full focus:outline-none focus:shadow-outline">
                        Apply Filters
                    </button>
                </div>
            </div>

            {/* Talent Listings */}
            <div className="talent-listings grid  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 px-10  gap-6">
                {filteredTalents.map(talent => (
                    <div key={talent.id} className="talent-card bg-white w-[300px] h-65  rounded-3xl p-4 shadow-md flex flex-col items-center">
                        {/* Container for image and text */}
                        <div className="flex items-center mb-3 w-full">
                            <img src={talent.image} alt={talent.name} className="w-16 h-16 rounded-full mr-4"/>
                            <div className="flex flex-col">
                                <h3 className="talent-name text-lg font-bold mb-1 text-gray-800 text-left w-full">{talent.name}</h3>
                                <p className="talent-title text-sm text-gray-600 mb-2 text-left w-full">{talent.title}</p>
                            </div>
                        </div>

                        {/* Skills and buttons remain below */}
                        <div className="talent-experience  text-sm text-gray-500 -mt-5 mb-4 w-full text-left">{talent.experience}</div>
                        <div className="talent-skills flex flex-wrap justify-center gap-2 mb-4 w-full">
                            {talent.skills.map((skill, index) => (
                                <span  key={index} className="skill-tag bg-[#e0e7ff] rounded-full py-1 px-3 text-xs text-gray-600">{skill}</span>
                            ))}
                        </div>  
                        <div className="talent-actions mt-5 flex gap-3 w-full justify-center">
                            <button className="view-profile-btn border border-blue-600 text-blue-600 font-bold py-2 px-4 rounded-full focus:outline-none focus:shadow-outline text-sm">
                                View Profile
                            </button>
                            <button className="shortlist-btn bg-blue-600 text-white font-bold py-2 px-4 rounded-full focus:outline-none focus:shadow-outline flex items-center gap-1 text-sm">
                                Shortlist <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><path fill="currentColor" d="m12 21l-1.45-1.3q-2.525-2.275-4.988-4.688T3.75 10.25Q2.775 9.1 2.388 8.05T2 5.75Q2 4.6 2.65 3.95T4.15 3.25q.95 0 1.7.35t1.45 1q.75.65 1.3 1.55t1.2 1.85q.65-1.15 1.225-2.05t1.325-1.55q.75-.65 1.5-.988t1.65-.337Q21 3.25 21.825 4.075T22.75 6.1q0 .9-.387 1.95t-1.013 2.15q-1 1.15-2.475 2.563T13.45 19.7L12 21Z"/></svg>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default MatchedTlent;