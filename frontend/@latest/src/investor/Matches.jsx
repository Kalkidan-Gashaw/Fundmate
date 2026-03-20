import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Filter,
  Users,
  Target,
  TrendingUp,
  DollarSign,
  Calendar,
  Eye,
  MessageSquare,
  Star,
  Award,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronRight,
  MapPin,
  Building2,
  Zap,
  Clock,
  Percent,
  BarChart3,
  Sparkles,
  Heart,
  Bookmark
} from "lucide-react";

const Matches = () => {
  const [matches, setMatches] = useState([]);
  const [filteredMatches, setFilteredMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSector, setSelectedSector] = useState("all");
  const [selectedStage, setSelectedStage] = useState("all");
  const [sortBy, setSortBy] = useState("matchScore");
  const [sendingRequest, setSendingRequest] = useState({});
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate();

  // Fetch matches on component mount
  useEffect(() => {
    fetchMatches();
  }, []);

  // Filter and sort matches whenever filters or sort changes
  useEffect(() => {
    let filtered = [...matches];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(match =>
        match.startupName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        match.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        match.sector?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sector filter
    if (selectedSector !== "all") {
      filtered = filtered.filter(match => match.sector === selectedSector);
    }

    // Stage filter
    if (selectedStage !== "all") {
      filtered = filtered.filter(match => match.fundingStage === selectedStage);
    }

    // Sort
    filtered.sort((a, b) => {
      if (sortBy === "matchScore") {
        return (b.matchScore || 0) - (a.matchScore || 0);
      } else if (sortBy === "fundingRequired") {
        return (a.fundingRequired || 0) - (b.fundingRequired || 0);
      } else if (sortBy === "valuation") {
        return (b.valuation || 0) - (a.valuation || 0);
      } else if (sortBy === "recent") {
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      }
      return 0;
    });

    setFilteredMatches(filtered);
  }, [matches, searchTerm, selectedSector, selectedStage, sortBy]);

  const fetchMatches = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get("http://localhost:5000/api/matchmaking", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setMatches(response.data || []);
    } catch (error) {
      console.error("Error fetching matches:", error);
      setError("Failed to load matches. Please try again.");
      setMatches([]);
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = async (startupId) => {
    try {
      setSendingRequest(prev => ({ ...prev, [startupId]: true }));
      
      await axios.post(
        "http://localhost:5000/api/connections/request",
        { startupId },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      
      // Update local state to show connection sent
      setMatches(prev => prev.map(match => 
        match.id === startupId ? { ...match, connectionStatus: "pending" } : match
      ));
      
      alert("Connection request sent successfully!");
    } catch (error) {
      console.error("Error sending connection request:", error);
      alert("Failed to send connection request. Please try again.");
    } finally {
      setSendingRequest(prev => ({ ...prev, [startupId]: false }));
    }
  };

  const toggleFavorite = (startupId) => {
    setFavorites(prev => 
      prev.includes(startupId) 
        ? prev.filter(id => id !== startupId)
        : [...prev, startupId]
    );
  };

  const getMatchScoreColor = (score) => {
    if (score >= 90) return "bg-gradient-to-r from-green-500 to-emerald-500";
    if (score >= 80) return "bg-gradient-to-r from-blue-500 to-cyan-500";
    if (score >= 70) return "bg-gradient-to-r from-yellow-500 to-orange-500";
    return "bg-gradient-to-r from-gray-500 to-slate-500";
  };

  const getFundingStageBadge = (stage) => {
    const stages = {
      'pre_seed': { label: 'Pre-Seed', color: 'bg-gray-100 text-gray-800' },
      'seed': { label: 'Seed', color: 'bg-green-100 text-green-800' },
      'series_a': { label: 'Series A', color: 'bg-blue-100 text-blue-800' },
      'series_b': { label: 'Series B', color: 'bg-purple-100 text-purple-800' },
      'series_c': { label: 'Series C+', color: 'bg-indigo-100 text-indigo-800' }
    };
    return stages[stage] || { label: stage, color: 'bg-gray-100 text-gray-800' };
  };

  const getSectorBadgeColor = (sector) => {
    const colors = {
      'Healthcare': 'bg-blue-100 text-blue-800',
      'Technology': 'bg-purple-100 text-purple-800',
      'Fintech': 'bg-green-100 text-green-800',
      'Renewable Energy': 'bg-emerald-100 text-emerald-800',
      'E-commerce': 'bg-yellow-100 text-yellow-800',
      'SaaS': 'bg-indigo-100 text-indigo-800',
      'AI & Machine Learning': 'bg-pink-100 text-pink-800',
      'Biotech': 'bg-red-100 text-red-800'
    };
    return colors[sector] || 'bg-gray-100 text-gray-800';
  };

  const formatCurrency = (amount) => {
    if (!amount) return "$0";
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Get unique sectors and stages for filters
  const uniqueSectors = [...new Set(matches.map(m => m.sector).filter(Boolean))];
  const uniqueStages = [...new Set(matches.map(m => m.fundingStage).filter(Boolean))];

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto py-20 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Finding your perfect matches...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Smart Matches</h1>
            <p className="text-gray-600">
              Discover startups that match your investment preferences
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <div className="flex items-center space-x-2">
              <div className="p-3 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg">
                <Target className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{filteredMatches.length}</p>
                <p className="text-sm text-gray-600">Total Matches</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search startups by name, description, or sector..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Sector Filter */}
            <div>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <select
                  value={selectedSector}
                  onChange={(e) => setSelectedSector(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none"
                >
                  <option value="all">All Sectors</option>
                  {uniqueSectors.map(sector => (
                    <option key={sector} value={sector}>{sector}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Stage Filter */}
            <div>
              <div className="relative">
                <TrendingUp className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <select
                  value={selectedStage}
                  onChange={(e) => setSelectedStage(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none"
                >
                  <option value="all">All Stages</option>
                  {uniqueStages.map(stage => {
                    const badge = getFundingStageBadge(stage);
                    return (
                      <option key={stage} value={stage}>{badge.label}</option>
                    );
                  })}
                </select>
              </div>
            </div>
          </div>

          {/* Sort Options */}
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <span className="text-sm text-gray-600">Sort by:</span>
              <div className="flex space-x-2">
                {[
                  { value: "matchScore", label: "Match Score" },
                  { value: "fundingRequired", label: "Funding Needed" },
                  { value: "valuation", label: "Valuation" },
                  { value: "recent", label: "Most Recent" }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSortBy(option.value)}
                    className={`px-3 py-1 text-sm rounded-full transition duration-200 ${
                      sortBy === option.value
                        ? "bg-green-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="text-sm text-gray-600">
              Showing {filteredMatches.length} of {matches.length} matches
            </div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-700 flex items-center">
            <AlertCircle className="h-5 w-5 mr-2" />
            {error}
          </p>
        </div>
      )}

      {/* Matches Grid */}
      {filteredMatches.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredMatches.map((match) => {
            const stageBadge = getFundingStageBadge(match.fundingStage);
            const matchScoreColor = getMatchScoreColor(match.matchScore || 0);
            
            return (
              <div key={match.id} className="bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition duration-300 overflow-hidden group">
                {/* Match Score Ribbon */}
                <div className="absolute top-4 right-4 z-10">
                  <div className={`${matchScoreColor} text-white px-4 py-2 rounded-full font-bold flex items-center shadow-lg`}>
                    <Percent className="h-4 w-4 mr-1" />
                    {match.matchScore || "N/A"}%
                  </div>
                </div>

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(match.id)}
                  className="absolute top-4 left-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-red-50 transition duration-200"
                >
                  <Heart className={`h-5 w-5 ${favorites.includes(match.id) ? 'text-red-500 fill-red-500' : 'text-gray-400'}`} />
                </button>

                {/* Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition duration-200">
                          {match.startupName}
                        </h3>
                        {match.isHot && (
                          <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full flex items-center">
                            <Sparkles className="h-3 w-3 mr-1" />
                            Hot Deal
                          </span>
                        )}
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className={`px-3 py-1 text-sm rounded-full ${getSectorBadgeColor(match.sector)}`}>
                          {match.sector}
                        </span>
                        <span className={`px-3 py-1 text-sm rounded-full ${stageBadge.color}`}>
                          {stageBadge.label}
                        </span>
                        {match.location && (
                          <span className="px-3 py-1 text-sm rounded-full bg-gray-100 text-gray-800 flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            {match.location}
                          </span>
                        )}
                      </div>

                      <p className="text-gray-600 line-clamp-2">
                        {match.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="p-6 border-b border-gray-100">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">
                        {formatCurrency(match.fundingRequired)}
                      </div>
                      <div className="text-sm text-gray-600 flex items-center justify-center">
                        <DollarSign className="h-4 w-4 mr-1" />
                        Funding Needed
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">
                        {formatCurrency(match.valuation)}
                      </div>
                      <div className="text-sm text-gray-600">Valuation</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">
                        {match.monthlyGrowth || "N/A"}%
                      </div>
                      <div className="text-sm text-gray-600 flex items-center justify-center">
                        <TrendingUp className="h-4 w-4 mr-1" />
                        Monthly Growth
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">
                        {match.teamSize || "N/A"}
                      </div>
                      <div className="text-sm text-gray-600 flex items-center justify-center">
                        <Users className="h-4 w-4 mr-1" />
                        Team Size
                      </div>
                    </div>
                  </div>
                </div>

                {/* Match Reasons */}
                {match.matchReasons && match.matchReasons.length > 0 && (
                  <div className="p-6 border-b border-gray-100">
                    <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                      Why this is a good match:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {match.matchReasons.slice(0, 3).map((reason, index) => (
                        <span key={index} className="px-3 py-1 bg-green-50 text-green-700 text-sm rounded-full">
                          {reason}
                        </span>
                      ))}
                      {match.matchReasons.length > 3 && (
                        <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                          +{match.matchReasons.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Clock className="h-4 w-4" />
                      <span>
                        {match.createdAt ? `Listed ${new Date(match.createdAt).toLocaleDateString()}` : 'Recently listed'}
                      </span>
                    </div>
                    
                    <div className="flex space-x-3">
                      <Link
                        to={`/startup/${match.id}`}
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200 font-medium flex items-center"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Link>
                      
                      {match.connectionStatus === "pending" ? (
                        <button
                          disabled
                          className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg font-medium flex items-center cursor-not-allowed"
                        >
                          <Clock className="h-4 w-4 mr-2" />
                          Request Sent
                        </button>
                      ) : match.connectionStatus === "accepted" ? (
                        <button
                          disabled
                          className="px-4 py-2 bg-green-100 text-green-700 rounded-lg font-medium flex items-center cursor-not-allowed"
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Connected
                        </button>
                      ) : (
                        <button
                          onClick={() => handleConnect(match.id)}
                          disabled={sendingRequest[match.id]}
                          className="px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition duration-200 font-medium flex items-center shadow-lg hover:shadow-xl"
                        >
                          {sendingRequest[match.id] ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                              Sending...
                            </>
                          ) : (
                            <>
                              <MessageSquare className="h-4 w-4 mr-2" />
                              Connect
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-16 bg-white rounded-xl shadow-lg border border-gray-100">
          <Target className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            {searchTerm || selectedSector !== "all" || selectedStage !== "all"
              ? "No matches found"
              : "No matches yet"}
          </h3>
          <p className="text-gray-600 max-w-md mx-auto mb-6">
            {searchTerm || selectedSector !== "all" || selectedStage !== "all"
              ? "Try adjusting your filters or search terms to find more matches."
              : "Update your investment preferences to get better startup matches."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {(searchTerm || selectedSector !== "all" || selectedStage !== "all") && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedSector("all");
                  setSelectedStage("all");
                }}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition duration-200 font-medium"
              >
                Clear Filters
              </button>
            )}
            <Link
              to="/investor/preferences"
              className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition duration-200 font-medium"
            >
              Update Preferences
            </Link>
          </div>
        </div>
      )}

      {/* Bottom Stats */}
      {filteredMatches.length > 0 && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg mr-4">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Average Match Score</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round(filteredMatches.reduce((sum, m) => sum + (m.matchScore || 0), 0) / filteredMatches.length)}%
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg mr-4">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Funding Opportunity</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(filteredMatches.reduce((sum, m) => sum + (m.fundingRequired || 0), 0))}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg mr-4">
                <Award className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Top Sector</p>
                <p className="text-2xl font-bold text-gray-900">
                  {(() => {
                    const sectorCounts = filteredMatches.reduce((acc, m) => {
                      acc[m.sector] = (acc[m.sector] || 0) + 1;
                      return acc;
                    }, {});
                    const topSector = Object.entries(sectorCounts).sort((a, b) => b[1] - a[1])[0];
                    return topSector ? topSector[0] : "N/A";
                  })()}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Matches;