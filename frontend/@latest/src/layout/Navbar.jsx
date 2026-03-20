import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Briefcase, LogOut, User, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Add safe navigation for user properties
  const userName = user?.name || "";
  const userRole = user?.role || "";

  return (
    <nav className="bg-white shadow-lg border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Briefcase className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">Fundmate</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {user ? (
              <>
                <Link
                  to="/"
                  className="text-gray-700 hover:text-blue-600 transition duration-200 font-medium"
                >
                  Dashboard
                </Link>
                
                {userRole === "ENTREPRENEUR" && (
                  <>
                    <Link
                      to="/startup/create"
                      className="text-gray-700 hover:text-blue-600 transition duration-200 font-medium"
                    >
                      Create Startup
                    </Link>
                    <Link
                      to="/startup/mine"
                      className="text-gray-700 hover:text-blue-600 transition duration-200 font-medium"
                    >
                      My Startup
                    </Link>
                    <Link
                      to="/connections/incoming"
                      className="text-gray-700 hover:text-blue-600 transition duration-200 font-medium"
                    >
                      Requests
                    </Link>
                  </>
                )}
                
                {userRole === "INVESTOR" && (
                  <>
                    <Link
                      to="/investor/preferences"
                      className="text-gray-700 hover:text-blue-600 transition duration-200 font-medium"
                    >
                      Preferences
                    </Link>
                    <Link
                      to="/investor/matches"
                      className="text-gray-700 hover:text-blue-600 transition duration-200 font-medium"
                    >
                      Matches
                    </Link>
                  </>
                )}
                
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="text-sm">
                      <p className="font-medium text-gray-900">{userName || "User"}</p>
                      {userRole && (
                        <p className="text-gray-500 capitalize">{userRole.toLowerCase()}</p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 text-gray-700 hover:text-red-600 transition duration-200"
                  >
                    <LogOut className="h-5 w-5" />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-blue-600 transition duration-200 font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200 font-medium"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 transition duration-200"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            {user ? (
              <div className="space-y-4">
                <div className="flex items-center space-x-3 pb-4 border-b border-gray-100">
                  <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{userName || "User"}</p>
                    {userRole && (
                      <p className="text-sm text-gray-500 capitalize">{userRole.toLowerCase()}</p>
                    )}
                  </div>
                </div>
                
                <Link
                  to="/"
                  className="block py-2 text-gray-700 hover:text-blue-600 transition duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
                
                {userRole === "ENTREPRENEUR" && (
                  <>
                    <Link
                      to="/startup/create"
                      className="block py-2 text-gray-700 hover:text-blue-600 transition duration-200"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Create Startup
                    </Link>
                    <Link
                      to="/startup/mine"
                      className="block py-2 text-gray-700 hover:text-blue-600 transition duration-200"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      My Startup
                    </Link>
                    <Link
                      to="/connections/incoming"
                      className="block py-2 text-gray-700 hover:text-blue-600 transition duration-200"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Requests
                    </Link>
                  </>
                )}
                
                {userRole === "INVESTOR" && (
                  <>
                    <Link
                      to="/investor/preferences"
                      className="block py-2 text-gray-700 hover:text-blue-600 transition duration-200"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Preferences
                    </Link>
                    <Link
                      to="/investor/matches"
                      className="block py-2 text-gray-700 hover:text-blue-600 transition duration-200"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Matches
                    </Link>
                  </>
                )}
                
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center space-x-2 py-3 text-red-600 hover:text-red-700 border-t border-gray-100 mt-4"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <Link
                  to="/login"
                  className="block py-3 text-center text-gray-700 hover:text-blue-600 transition duration-200 border-b border-gray-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block py-3 bg-blue-600 text-white rounded-lg text-center hover:bg-blue-700 transition duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;