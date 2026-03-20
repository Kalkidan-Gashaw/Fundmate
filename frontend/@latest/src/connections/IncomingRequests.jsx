import axios from "axios";
import { useEffect, useState } from "react";
import {
  Users,
  Clock,
  CheckCircle,
  XCircle,
  MessageSquare,
  Building2,
  DollarSign,
  Calendar,
  Filter,
  Search,
  AlertCircle,
  ChevronRight,
  MoreVertical,
  Eye,
  Mail,
  Phone,
  MapPin,
  TrendingUp,
  Star
} from "lucide-react";

const IncomingRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all"); // all, pending, accepted, rejected
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/connections/incoming", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setRequests(res.data);
    } catch (err) {
      setError("Failed to load requests. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (requestId, newStatus) => {
    try {
      await axios.put(
        `http://localhost:5000/api/connections/${requestId}/status`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      
      // Update local state
      setRequests(requests.map(req => 
        req.id === requestId ? { ...req, status: newStatus } : req
      ));
      
      alert(`Request ${newStatus.toLowerCase()} successfully!`);
    } catch (err) {
      alert("Failed to update request status");
      console.error(err);
    }
  };

  const handleSendMessage = (investorId) => {
    // Implement message sending logic
    console.log("Send message to investor:", investorId);
    // Could open a modal or navigate to messaging page
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'expired':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'accepted':
        return <CheckCircle className="h-4 w-4" />;
      case 'rejected':
        return <XCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const filteredRequests = requests.filter(request => {
    // Apply status filter
    if (filter !== 'all' && request.status?.toLowerCase() !== filter.toLowerCase()) {
      return false;
    }
    
    // Apply search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      return (
        request.investorName?.toLowerCase().includes(searchLower) ||
        request.investorCompany?.toLowerCase().includes(searchLower) ||
        request.message?.toLowerCase().includes(searchLower) ||
        request.startupName?.toLowerCase().includes(searchLower)
      );
    }
    
    return true;
  });

  const stats = {
    total: requests.length,
    pending: requests.filter(r => r.status?.toLowerCase() === 'pending').length,
    accepted: requests.filter(r => r.status?.toLowerCase() === 'accepted').length,
    rejected: requests.filter(r => r.status?.toLowerCase() === 'rejected').length,
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto py-12 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading requests...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto py-12">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
          <AlertCircle className="h-12 w-12 text-red-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-red-800 mb-2">Error Loading Requests</h3>
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={fetchRequests}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-200"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Incoming Requests
        </h1>
        <p className="text-gray-600">
          Manage investor requests for your startup
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Requests</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Pending</p>
              <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Accepted</p>
              <p className="text-2xl font-bold text-gray-900">{stats.accepted}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Rejected</p>
              <p className="text-2xl font-bold text-gray-900">{stats.rejected}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <XCircle className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search investors or messages..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none w-full md:w-64"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Filter className="h-5 w-5 text-gray-400 mr-2" />
              <span className="text-sm text-gray-600 mr-2">Filter by:</span>
            </div>
            <div className="flex space-x-2">
              {[
                { value: 'all', label: 'All' },
                { value: 'pending', label: 'Pending' },
                { value: 'accepted', label: 'Accepted' },
                { value: 'rejected', label: 'Rejected' },
              ].map((item) => (
                <button
                  key={item.value}
                  onClick={() => setFilter(item.value)}
                  className={`px-3 py-1 text-sm rounded-lg transition duration-200 ${
                    filter === item.value
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Requests List */}
      <div className="space-y-6">
        {filteredRequests.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-lg border border-gray-100">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Requests Found</h3>
            <p className="text-gray-600 mb-6">
              {searchTerm 
                ? "No requests match your search criteria"
                : "You don't have any incoming requests yet"}
            </p>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
              >
                Clear Search
              </button>
            )}
          </div>
        ) : (
          filteredRequests.map((request) => (
            <div key={request.id} className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-200">
              <div className="p-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  {/* Left Side - Investor Info */}
                  <div className="flex-1">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                        {request.investorName?.charAt(0) || "I"}
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <h3 className="text-lg font-bold text-gray-900">
                            {request.investorName || "Investor"}
                          </h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(request.status)}`}>
                            {getStatusIcon(request.status)}
                            {request.status || 'Pending'}
                          </span>
                        </div>
                        
                        {request.investorCompany && (
                          <div className="flex items-center text-gray-600 mb-1">
                            <Building2 className="h-4 w-4 mr-2" />
                            <span>{request.investorCompany}</span>
                          </div>
                        )}
                        
                        {request.investmentRange && (
                          <div className="flex items-center text-gray-600 mb-1">
                            <DollarSign className="h-4 w-4 mr-2" />
                            <span>Investment Range: {request.investmentRange}</span>
                          </div>
                        )}
                        
                        {request.message && (
                          <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-start">
                              <MessageSquare className="h-4 w-4 text-gray-400 mr-2 mt-1 flex-shrink-0" />
                              <p className="text-gray-700">{request.message}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Side - Actions & Info */}
                  <div className="md:w-64">
                    <div className="space-y-4">
                      {/* Request Info */}
                      <div className="space-y-2">
                        {request.createdAt && (
                          <div className="flex items-center text-sm text-gray-500">
                            <Calendar className="h-4 w-4 mr-2" />
                            <span>{new Date(request.createdAt).toLocaleDateString()}</span>
                          </div>
                        )}
                        
                        {request.matchScore && (
                          <div className="flex items-center text-sm">
                            <Star className="h-4 w-4 text-yellow-500 mr-2" />
                            <span className="text-gray-700">Match Score: <span className="font-bold">{request.matchScore}%</span></span>
                          </div>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-col gap-2">
                        {request.status?.toLowerCase() === 'pending' && (
                          <>
                            <button
                              onClick={() => handleStatusUpdate(request.id, 'accepted')}
                              className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition duration-200 font-medium flex items-center justify-center"
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Accept Request
                            </button>
                            <button
                              onClick={() => handleStatusUpdate(request.id, 'rejected')}
                              className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-200 font-medium flex items-center justify-center"
                            >
                              <XCircle className="h-4 w-4 mr-2" />
                              Decline Request
                            </button>
                          </>
                        )}
                        
                        {request.status?.toLowerCase() === 'accepted' && (
                          <button
                            onClick={() => handleSendMessage(request.investorId)}
                            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 font-medium flex items-center justify-center"
                          >
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Send Message
                          </button>
                        )}
                        
                        <button
                          onClick={() => console.log("View investor profile:", request.investorId)}
                          className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200 font-medium flex items-center justify-center"
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Profile
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Tips Section */}
      <div className="mt-12 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
        <div className="flex items-start">
          <AlertCircle className="h-6 w-6 text-blue-600 mr-3 flex-shrink-0" />
          <div>
            <h3 className="font-bold text-gray-900 mb-2">Tips for Managing Requests</h3>
            <ul className="text-gray-700 space-y-1">
              <li>• Respond to requests within 48 hours for better engagement</li>
              <li>• Review investor profiles before accepting requests</li>
              <li>• Use the match score to identify the best fits</li>
              <li>• Consider scheduling a discovery call with promising investors</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncomingRequests;