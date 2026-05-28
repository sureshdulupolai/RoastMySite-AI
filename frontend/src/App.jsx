import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { ReportProvider } from './context/ReportContext';
import { Navbar } from './components/layout/Navbar';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { AdminRoute } from './routes/AdminRoute';

// Pages
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { RegisterAdmin } from './pages/RegisterAdmin';
import { Analyze } from './pages/Analyze';
import { Dashboard } from './pages/Dashboard';
import { Compare } from './pages/Compare';
import { History } from './pages/History';
import { Progress } from './pages/Progress';
import { Settings } from './pages/Settings';
import { Admin } from './pages/Admin';
import { NotFound } from './pages/NotFound';

function App() {
  return (
    <Router>
      <ToastProvider>
        <AuthProvider>
          <ReportProvider>
            <ThemeProvider>
              <div className="min-h-screen bg-[#020617] text-white flex flex-col justify-between">
                <div>
                  <Navbar />
                  <Routes>
                    {/* Unauthenticated routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/register-admin" element={<RegisterAdmin />} />

                    {/* Authenticated protected routes */}
                    <Route
                      path="/analyze"
                      element={
                        <ProtectedRoute>
                          <Analyze />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/dashboard"
                      element={
                        <ProtectedRoute>
                          <Dashboard />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/compare"
                      element={
                        <ProtectedRoute>
                          <Compare />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/history"
                      element={
                        <ProtectedRoute>
                          <History />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/progress"
                      element={
                        <ProtectedRoute>
                          <Progress />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/settings"
                      element={
                        <ProtectedRoute>
                          <Settings />
                        </ProtectedRoute>
                      }
                    />

                    {/* Admin restricted route */}
                    <Route
                      path="/admin"
                      element={
                        <AdminRoute>
                          <Admin />
                        </AdminRoute>
                      }
                    />

                    {/* Fallback 404 */}
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </div>
              </div>
            </ThemeProvider>
          </ReportProvider>
        </AuthProvider>
      </ToastProvider>
    </Router>
  );
}

export default App;
