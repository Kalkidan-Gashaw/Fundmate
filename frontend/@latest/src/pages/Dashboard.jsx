import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import {
  Rocket,
  TrendingUp,
  Users,
  DollarSign,
  Target,
  Zap,
  Briefcase,
  BarChart3,
  Lightbulb,
  ArrowRight,
  Calendar,
  Bell,
  Award,
  TrendingDown,
  Clock,
  Star,
  TrendingUp as TrendingUpIcon,
  Shield,
  Globe,
  FileText,
  PieChart,
  Heart,
  CheckCircle,
  XCircle,
  ChevronRight,
  MessageSquare
} from "lucide-react";

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);

  // If user is not logged in, show landing page
  if (!user) {
    return (
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center py-16 md:py-24 px-4">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full mb-6">
            <Rocket className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Connect <span className="text-blue-600">Startups</span> with <span className="text-green-600">Investors</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
            The perfect platform for entrepreneurs to find funding and for investors to discover the next big thing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition duration-200 font-medium text-lg shadow-lg hover:shadow-xl"
            >
              Get Started 
            </Link>
            <Link
              to="/login"
              className="bg-white border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-xl hover:bg-gray-50 transition duration-200 font-medium text-lg"
            >
              Login
            </Link>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 px-4">
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
            <div className="text-gray-600">Startups</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">20+</div>
            <div className="text-gray-600">Investors</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">$50k+</div>
            <div className="text-gray-600">Funds Raised</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-3xl font-bold text-yellow-600 mb-2">30+</div>
            <div className="text-gray-600">Successful Matches</div>
          </div>
        </div>

        
        {/* Features Section */}
<div className="px-4 mb-20">
  <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How It Works</h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
      <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
        <Briefcase className="h-7 w-7 text-blue-600" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-4">For Entrepreneurs</h3>
      <ul className="space-y-3 text-gray-600">
        <li className="flex items-center">
          <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
          Create startup profile
        </li>
        <li className="flex items-center">
          <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
          Find perfect investors
        </li>
        <li className="flex items-center">
          <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
          Manage connections
        </li>
      </ul>
    </div>
    
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
      <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
        <DollarSign className="h-7 w-7 text-green-600" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-4">For Investors</h3>
      <ul className="space-y-3 text-gray-600">
        <li className="flex items-center">
          <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
          Discover promising startups
        </li>
        <li className="flex items-center">
          <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
          Smart matching algorithm
        </li>
        <li className="flex items-center">
          <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
          Track portfolio
        </li>
      </ul>
    </div>
    
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
      <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
        <Target className="h-7 w-7 text-purple-600" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-4">Smart Matching</h3>
      <ul className="space-y-3 text-gray-600">
        <li className="flex items-center">
          <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
          Industry-specific matching
        </li>
        <li className="flex items-center">
          <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
          Funding stage compatibility
        </li>
        <li className="flex items-center">
          <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
          Success rate tracking
        </li>
      </ul>
    </div>
  </div>
</div>

      
        
      </div>
    );
  }

  // If user is logged in, show role-specific dashboard
  return (
    <div className="max-w-7xl mx-auto">
      {/* Welcome Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Welcome back, <span className="text-blue-600">{user.name}</span>!
            </h1>
            <div className="flex items-center space-x-4">
              <div className={`px-4 py-2 rounded-full text-sm font-medium ${
                user.role === "ENTREPRENEUR" 
                  ? "bg-blue-100 text-blue-800" 
                  : "bg-green-100 text-green-800"
              }`}>
                <span className="flex items-center">
                  {user.role === "ENTREPRENEUR" ? (
                    <>
                      <Rocket className="h-4 w-4 mr-2" />
                      Startup Founder
                    </>
                  ) : (
                    <>
                      <DollarSign className="h-4 w-4 mr-2" />
                      Investor
                    </>
                  )}
                </span>
              </div>
              <div className="text-gray-600">
                Last login: Today, {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
          <div className="mt-4 md:mt-0 flex items-center space-x-4">
            <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition duration-200">
              <Bell className="h-5 w-5" />
            </button>
            <button 
              onClick={logout}
              className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition duration-200 font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

     

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Role-specific Content */}
          {user.role === "ENTREPRENEUR" ? (
            <>
              {/* Quick Actions for Entrepreneurs */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900 flex items-center">
                    <Zap className="h-5 w-5 text-yellow-600 mr-2" />
                    Quick Actions
                  </h2>
                  <Link to="/startup/mine" className="text-sm text-blue-600 hover:text-blue-700">
                    View All
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Link
                    to="/startup/create"
                    className="p-4 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition duration-200 group"
                  >
                    <div className="flex items-center">
                      <div className="p-3 bg-blue-100 rounded-lg mr-4 group-hover:bg-blue-200">
                        <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Create Startup Profile</p>
                        <p className="text-sm text-gray-500">Set up your company details</p>
                      </div>
                    </div>
                  </Link>

                  <Link
                    to="/investor/matches"
                    className="p-4 rounded-lg border border-gray-200 hover:border-green-500 hover:bg-green-50 transition duration-200 group"
                  >
                    <div className="flex items-center">
                      <div className="p-3 bg-green-100 rounded-lg mr-4 group-hover:bg-green-200">
                        <Users className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Find Investors</p>
                        <p className="text-sm text-gray-500">Match with potential backers</p>
                      </div>
                    </div>
                  </Link>

                  <Link
                    to="/startup/mine"
                    className="p-4 rounded-lg border border-gray-200 hover:border-purple-500 hover:bg-purple-50 transition duration-200 group"
                  >
                    <div className="flex items-center">
                      <div className="p-3 bg-purple-100 rounded-lg mr-4 group-hover:bg-purple-200">
                        <FileText className="h-6 w-6 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">My Startup</p>
                        <p className="text-sm text-gray-500">View and edit your profile</p>
                      </div>
                    </div>
                  </Link>

                  <Link
                    to="/connections/incoming"
                    className="p-4 rounded-lg border border-gray-200 hover:border-red-500 hover:bg-red-50 transition duration-200 group"
                  >
                    <div className="flex items-center">
                      <div className="p-3 bg-red-100 rounded-lg mr-4 group-hover:bg-red-200">
                        <MessageSquare className="h-6 w-6 text-red-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Incoming Requests</p>
                        <p className="text-sm text-gray-500">View investor requests</p>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
                <div className="space-y-4">
                  {[
                    { id: 1, action: "New investor match - Tech Ventures", time: "2 hours ago", type: "success" },
                    { id: 2, action: "Pitch deck reviewed by Angel Fund", time: "1 day ago", type: "info" },
                    { id: 3, action: "Meeting scheduled with Capital Partners", time: "2 days ago", type: "warning" },
                    { id: 4, action: "Profile viewed by 5 investors", time: "3 days ago", type: "success" },
                  ].map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition duration-200">
                      <div className="flex items-center">
                        <div className={`p-2 rounded-lg mr-4 ${
                          activity.type === 'success' ? 'bg-green-100' :
                          activity.type === 'info' ? 'bg-blue-100' :
                          activity.type === 'warning' ? 'bg-yellow-100' : 'bg-gray-100'
                        }`}>
                          {activity.type === 'success' && <CheckCircle className="h-5 w-5 text-green-600" />}
                          {activity.type === 'info' && <Bell className="h-5 w-5 text-blue-600" />}
                          {activity.type === 'warning' && <Clock className="h-5 w-5 text-yellow-600" />}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{activity.action}</p>
                          <p className="text-sm text-gray-500">{activity.time}</p>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Quick Actions for Investors */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900 flex items-center">
                    <Zap className="h-5 w-5 text-yellow-600 mr-2" />
                    Investment Opportunities
                  </h2>
                  <Link to="/investor/matches" className="text-sm text-blue-600 hover:text-blue-700">
                    View All
                  </Link>
                </div>
                <div className="space-y-4">
                  {[
                    { id: 1, name: "AI HealthTech", sector: "Healthcare AI", funding: "$500K", match: "95%" },
                    { id: 2, name: "Clean Energy Startup", sector: "Renewable Energy", funding: "$1.2M", match: "88%" },
                    { id: 3, name: "FinTech Platform", sector: "Financial Services", funding: "$750K", match: "92%" },
                  ].map((opportunity) => (
                    <div key={opportunity.id} className="p-4 border border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-md transition duration-200">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-gray-900">{opportunity.name}</h3>
                          <p className="text-sm text-gray-500">{opportunity.sector}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-gray-900">{opportunity.funding}</p>
                          <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full mt-1">
                            {opportunity.match} Match
                          </span>
                        </div>
                      </div>
                      <div className="mt-4 flex justify-between">
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                          View Details
                        </button>
                        <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
                          Connect
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Portfolio Summary */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Portfolio Summary</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-blue-50 rounded-xl">
                    <p className="text-sm text-gray-600">Active Investments</p>
                    <p className="text-2xl font-bold text-gray-900">8</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-xl">
                    <p className="text-sm text-gray-600">Total Return</p>
                    <p className="text-2xl font-bold text-gray-900">+32%</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-xl">
                    <p className="text-sm text-gray-600">Avg. Investment</p>
                    <p className="text-2xl font-bold text-gray-900">$150K</p>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Platform Statistics */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Platform Overview</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4">
                <div className="text-2xl font-bold text-blue-600">10+</div>
                <div className="text-sm text-gray-600">Active Startups</div>
              </div>
              <div className="text-center p-4">
                <div className="text-2xl font-bold text-green-600">5+</div>
                <div className="text-sm text-gray-600">Investors</div>
              </div>
              <div className="text-center p-4">
                <div className="text-2xl font-bold text-purple-600">$50k</div>
                <div className="text-sm text-gray-600">Funds Raised</div>
              </div>
              <div className="text-center p-4">
                <div className="text-2xl font-bold text-yellow-600">92%</div>
                <div className="text-sm text-gray-600">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* Profile Summary */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {user.name?.charAt(0) || "U"}
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{user.name}</h3>
                <p className="text-sm text-gray-500">{user.email}</p>
                <span className={`inline-block mt-1 px-3 py-1 text-xs rounded-full ${
                  user.role === "ENTREPRENEUR" 
                    ? "bg-blue-100 text-blue-800" 
                    : "bg-green-100 text-green-800"
                }`}>
                  {user.role === "ENTREPRENEUR" ? "Startup Founder" : "Investor"}
                </span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Member Since</span>
                <span className="font-medium">{new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Profile Complete</span>
                <span className="font-medium text-green-600">85%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Account Status</span>
                <span className="font-medium text-green-600 flex items-center">
                  <Shield className="h-4 w-4 mr-1" />
                  Verified
                </span>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-200">
              <Link 
                to={user.role === "ENTREPRENEUR" ? "/startup/mine" : "/investor/preferences"}
                className="block w-full text-center py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition duration-200"
              >
                {user.role === "ENTREPRENEUR" ? "View Startup Profile" : "Update Preferences"}
              </Link>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <Calendar className="h-5 w-5 text-purple-600 mr-2" />
              Upcoming Events
            </h2>
            <div className="space-y-4">
              <div className="p-3 bg-purple-50 rounded-lg">
                <p className="font-medium text-gray-900">Investor Pitch Session</p>
                <p className="text-sm text-gray-500">Tomorrow, 2:00 PM</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="font-medium text-gray-900">Fundraising Workshop</p>
                <p className="text-sm text-gray-500">In 3 days, 10:00 AM</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="font-medium text-gray-900">Networking Mixer</p>
                <p className="text-sm text-gray-500">Next Week, 6:00 PM</p>
              </div>
            </div>
          </div>

          
         

         
        </div>
      </div>
    </div>
  );
};

export default Dashboard;