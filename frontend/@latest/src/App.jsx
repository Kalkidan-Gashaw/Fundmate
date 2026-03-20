import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Login from "./auth/Login";
import Register from "./auth/Register";
import Dashboard from "./pages/Dashboard";
import CreateStartup from "./startup/CreateStartup";
import MyStartup from "./startup/MyStartup";
import Preferences from "./investor/Preferences";
import Matches from "./investor/Matches";
import IncomingRequests from "./connections/IncomingRequests";
import Navbar from "./layout/Navbar";
import ProtectedRoute from "./layout/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
          <Navbar />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              <Route
                path="/startup/create"
                element={
                  <ProtectedRoute role="ENTREPRENEUR">
                    <CreateStartup />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/startup/mine"
                element={
                  <ProtectedRoute role="ENTREPRENEUR">
                    <MyStartup />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/investor/preferences"
                element={
                  <ProtectedRoute role="INVESTOR">
                    <Preferences />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/investor/matches"
                element={
                  <ProtectedRoute role="INVESTOR">
                    <Matches />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/connections/incoming"
                element={
                  <ProtectedRoute role="ENTREPRENEUR">
                    <IncomingRequests />
                  </ProtectedRoute>
                }
              />
              
              <Route path="/" element={<Dashboard />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          
          {/* Footer */}
          <footer className="bg-white border-t border-gray-200 mt-12">
            <div className="container mx-auto px-4 py-6 text-center text-gray-600">
              <p>© 2024 StartupMatch. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;