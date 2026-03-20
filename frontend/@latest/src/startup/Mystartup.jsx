import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import {
  Building2,
  DollarSign,
  Target,
  Calendar,
  Edit,
  Users,
  TrendingUp,
  BarChart3,
  FileText,
  Globe,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react";

const MyStartup = () => {
  const { user } = useContext(AuthContext);
  const [startup, setStartup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStartup();
  }, []);

  const fetchStartup = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:5000/api/startups/mine", {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      setStartup(response.data);
      setError("");
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError("You haven't created a startup profile yet.");
      } else {
        setError("Failed to load startup data.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading your startup profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-6">
          <div className="flex items-center">
            <AlertCircle className="h-5 w-5 text-yellow-600 mr-3" />
            <p className="text-yellow-800">{error}</p>
          </div>
          <div className="mt-4">
            <Link
              to="/startup/create"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
            >
              Create Startup Profile
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!startup) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">No Startup Found</h2>
        <p className="text-gray-600 mb-6">You haven't created a startup profile yet.</p>
        <Link
          to="/startup/create"
          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition duration-200"
        >
          Create Your Startup Profile
        </Link>
      </div>
    );
  }

  // Format funding amount
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {startup.startupName}
          </h1>
          <div className="flex items-center space-x-4">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
              {startup.sector}
            </span>
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
              {startup.fundingStage.replace('_', ' ').toUpperCase()}
            </span>
          </div>
        </div>
        <div className="mt-4 md:mt-0">
          <Link
            to="/startup/create"
            className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200"
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit Profile
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Funding Required</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(startup.fundingRequired)}
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Investor Matches</p>
              <p className="text-2xl font-bold text-gray-900">12</p>
              <p className="text-xs text-green-600 mt-1">+3 this week</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Users className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Profile Views</p>
              <p className="text-2xl font-bold text-gray-900">245</p>
              <p className="text-xs text-purple-600 mt-1">+45 this month</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Startup Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Description */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <FileText className="h-5 w-5 text-blue-600 mr-2" />
              About Our Startup
            </h2>
            <div className="prose max-w-none">
              <p className="text-gray-700 whitespace-pre-line">{startup.description}</p>
            </div>
          </div>

          {/* Additional Info */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Startup Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">
                    Industry Sector
                  </label>
                  <p className="font-medium text-gray-900">{startup.sector}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">
                    Funding Stage
                  </label>
                  <p className="font-medium text-gray-900 capitalize">
                    {startup.fundingStage.replace('_', ' ')}
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">
                    Funding Required
                  </label>
                  <p className="font-medium text-gray-900">
                    {formatCurrency(startup.fundingRequired)}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">
                    Created Date
                  </label>
                  <p className="font-medium text-gray-900">
                    {new Date(startup.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Actions & Status */}
        <div className="space-y-8">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
            <div className="space-y-3">
              <Link
                to="/investor/matches"
                className="block p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition duration-200"
              >
                View Investor Matches
              </Link>
              <Link
                to="/connections/incoming"
                className="block p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition duration-200"
              >
                Incoming Requests
              </Link>
              <button className="w-full text-left p-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition duration-200">
                Share Profile
              </button>
              <button className="w-full text-left p-3 bg-yellow-50 text-yellow-700 rounded-lg hover:bg-yellow-100 transition duration-200">
                Generate Report
              </button>
            </div>
          </div>

          {/* Profile Completion */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl shadow-lg p-6 border border-blue-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Profile Status</h2>
            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Completion</span>
                <span>85%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center text-sm">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                <span>Basic Information</span>
              </li>
              <li className="flex items-center text-sm">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                <span>Funding Details</span>
              </li>
              <li className="flex items-center text-sm">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                <span>Description</span>
              </li>
              <li className="flex items-center text-sm text-gray-500">
                <Clock className="h-4 w-4 text-yellow-500 mr-2" />
                <span>Add Team Members</span>
              </li>
              <li className="flex items-center text-sm text-gray-500">
                <Clock className="h-4 w-4 text-yellow-500 mr-2" />
                <span>Upload Pitch Deck</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyStartup;