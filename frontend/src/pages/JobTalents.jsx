import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BsArrowLeft, BsStar, BsEnvelope, BsGlobe, BsBriefcase, BsClock, BsCheckCircle, BsXCircle } from 'react-icons/bs';

function JobTalents() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    const fetchJobTalents = async () => {
      try {
        const token = localStorage.getItem('jwtToken');
        if (!token) {
          setError('Fadlan login samee si aad u aragto talents-ka!');
          setLoading(false);
          return;
        }

        const response = await fetch(`http://localhost:3000/api/v1/employers/jobs/${jobId}/talents`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Failed to fetch job talents');
        }

        const result = await response.json();
        setData(result.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJobTalents();
  }, [jobId]);

  const filteredTalents = data?.talents?.filter(talent => {
    const matchesSearch = talent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         talent.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = filterStatus === 'all' || 
                         (filterStatus === 'ready' && talent.isReadyToWork) ||
                         (filterStatus === 'approved' && talent.screeningStatus === 'Approved');

    return matchesSearch && matchesFilter;
  }) || [];

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved': return 'text-green-600 bg-green-100';
      case 'Pending': return 'text-yellow-600 bg-yellow-100';
      case 'Rejected': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading talents...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-6xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => navigate('/EmplyeProfile')}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => navigate('/EmplyeProfile')}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <BsArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Job Applicants</h1>
                <p className="text-gray-600">{data?.job?.title}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500">Total Applicants</div>
              <div className="text-2xl font-bold text-blue-600">{data?.totalApplicants || 0}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Job Details Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900 mb-2">{data?.job?.title}</h2>
              <p className="text-gray-600 mb-4">{data?.job?.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {data?.job?.requiredSkills?.map((skill, index) => (
                  <span key={index} className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <BsBriefcase className="w-4 h-4" />
                  <span>{data?.job?.experience} years exp</span>
                </div>
                <div className="flex items-center space-x-1">
                  <BsGlobe className="w-4 h-4" />
                  <span>{data?.job?.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <BsClock className="w-4 h-4" />
                  <span>{data?.job?.employmentType}</span>
                </div>
                <div className="font-semibold text-green-600">
                  ${data?.job?.budget}/year
                </div>
              </div>
            </div>
            <div className="text-right">
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                data?.job?.status === 'Open' ? 'bg-green-100 text-green-600' :
                data?.job?.status === 'Closed' ? 'bg-red-100 text-red-600' :
                'bg-yellow-100 text-yellow-600'
              }`}>
                {data?.job?.status}
              </span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Search Talents</label>
              <input
                type="text"
                placeholder="Search by name or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="sm:w-48">
              <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Status</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Talents</option>
                <option value="ready">Ready to Work</option>
                <option value="approved">Approved</option>
              </select>
            </div>
          </div>
        </div>

        {/* Talents List */}
        <div className="space-y-4">
          {filteredTalents.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
              <div className="text-gray-400 text-6xl mb-4">👥</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No talents found</h3>
              <p className="text-gray-600">
                {data?.talents?.length === 0 
                  ? "No one has applied to this job yet." 
                  : "No talents match your current filters."}
              </p>
            </div>
          ) : (
            filteredTalents.map((talent) => (
              <div key={talent._id} className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-bold text-lg">
                          {talent.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{talent.name}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span>{talent.experience} years experience</span>
                          <span>•</span>
                          <span>{talent.location}</span>
                          <span>•</span>
                          <span>${talent.expectedSalary}/year</span>
                        </div>
                      </div>
                    </div>

                    {/* Match Score */}
                    <div className="flex items-center space-x-2 mb-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getScoreColor(talent.matchScore)}`}>
                        {talent.matchScore}% Match
                      </span>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <BsStar 
                            key={i} 
                            className={`w-4 h-4 ${i < Math.floor(talent.matchScore / 20) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                          />
                        ))}
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="mb-3">
                      <div className="flex flex-wrap gap-1">
                        {talent.skills.map((skill, index) => (
                          <span 
                            key={index} 
                            className={`px-2 py-1 rounded-full text-xs ${
                              talent.matchingSkills.includes(skill)
                                ? 'bg-green-100 text-green-600 font-semibold'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {skill}
                            {talent.matchingSkills.includes(skill) && (
                              <BsCheckCircle className="inline ml-1 w-3 h-3" />
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Match Reasons */}
                    {talent.matchReasons.length > 0 && (
                      <div className="mb-3">
                        <p className="text-sm text-gray-600">
                          <strong>Why they match:</strong> {talent.matchReasons.join(', ')}
                        </p>
                      </div>
                    )}

                    {/* Additional Info */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">Education:</span> {talent.educationLevel || 'Not specified'}
                      </div>
                      <div>
                        <span className="font-medium">Languages:</span> {talent.languages?.join(', ') || 'Not specified'}
                      </div>
                      <div>
                        <span className="font-medium">Availability:</span> {talent.availability || 'Not specified'}
                      </div>
                      <div>
                        <span className="font-medium">Employment Type:</span> {talent.employmentType}
                      </div>
                    </div>

                    {/* Status Badges */}
                    <div className="flex items-center space-x-2 mt-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(talent.screeningStatus)}`}>
                        {talent.screeningStatus}
                      </span>
                      {talent.isReadyToWork && (
                        <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-600">
                          Ready to Work
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-end space-y-2 ml-4">
                    <button 
                      className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm"
                      onClick={() => window.open(`mailto:${talent.email}`, '_blank')}
                    >
                      <BsEnvelope className="w-4 h-4" />
                      <span>Contact</span>
                    </button>
                    {talent.portfolioUrl && (
                      <a 
                        href={talent.portfolioUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 text-green-600 hover:text-green-700 text-sm"
                      >
                        <BsGlobe className="w-4 h-4" />
                        <span>Portfolio</span>
                      </a>
                    )}
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm">
                      View Full Profile
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default JobTalents; 