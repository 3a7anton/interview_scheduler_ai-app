import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ErrorBoundary from './components/ErrorBoundary';
import DashboardLayout from './components/Layout/DashboardLayout';
import { useLenis } from './hooks/useLenis';
import { useGSAP } from './hooks/useGSAP';
import { motion } from 'framer-motion';
import './App.css';

// Lazy load all page components for better code splitting
const LoginPage = React.lazy(() => import('./pages/Auth/LoginPage'));
const SignupPage = React.lazy(() => import('./pages/Auth/SignupPage'));
const DashboardPage = React.lazy(() => import('./pages/Dashboard/DashboardPage'));
const AvailabilityPage = React.lazy(() => import('./pages/Availability/AvailabilityPage'));
const BookingsPage = React.lazy(() => import('./pages/Bookings/BookingsPage'));
const CalendarPage = React.lazy(() => import('./pages/Calendar/CalendarPage'));
const AnalyticsPage = React.lazy(() => import('./pages/Analytics/AnalyticsPage'));
const EmailTemplatePage = React.lazy(() => import('./pages/EmailTemplate/EmailTemplatePage'));
const SettingsPage = React.lazy(() => import('./pages/Settings/SettingsPage'));
const PublicBookingPage = React.lazy(() => import('./pages/PublicBooking/PublicBookingPage'));

// Loading component for lazy-loaded routes
const PageLoader: React.FC = () => (
  <div className="app__page-loader">
    <div className="app__loading-spinner" />
    <p className="app__loading-text">Loading...</p>
  </div>
);

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return (
      <div className="app__protected-route-loading">
        <div className="app__loading-spinner" />
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

// Landing Page Component
const LandingPage: React.FC = () => {
  const { containerRef } = useGSAP();
  const { currentUser } = useAuth();



  return (
    <div ref={containerRef} className="app__landing-page">
      {/* Enhanced Floating Background Elements with Light Blue Theme */}
      <div className="app__background-elements">
        <div className="app__bg-element app__bg-element--1"></div>
        <div className="app__bg-element app__bg-element--2"></div>
        <div className="app__bg-element app__bg-element--3"></div>
        <div className="app__bg-element app__bg-element--4"></div>
        <div className="app__bg-element app__bg-element--5"></div>
        
        {/* Geometric shapes with Light Blue theme */}
        <div className="app__bg-geometric app__bg-geometric--1"></div>
        <div className="app__bg-geometric app__bg-geometric--2"></div>
        <div className="app__bg-geometric app__bg-geometric--3"></div>
      </div>

      {/* Hero Section */}
      <section className="app__hero-section">
        <div className="app__hero-container">
          <header className="app__header">
            <div className="app__logo-section">
              <div className="app__logo-icon">
                <span className="app__logo-emoji">📅</span>
                <div className="app__logo-glow-1"></div>
                <div className="app__logo-glow-2"></div>
              </div>
              <div className="app__title-section">
                <h1 className="app__main-title">
                  Interview
                </h1>
                <h1 className="app__sub-title">
                  Scheduler
                </h1>
              </div>
            </div>
            <p className="app__description">
              Transform your hiring process with our 
              <span className="app__description-highlight">&nbsp;AI-powered&nbsp;</span>
              interview scheduling platform
            </p>
            <div className="app__cta-section">
              {currentUser ? (
                <motion.a
                  href="/dashboard"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-16 py-6 btn-gradient text-blue-700 rounded-4xl font-bold text-xl shadow-2xl transform transition-all duration-300 animate-glow group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    🚀 Go to Dashboard
                    <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </motion.a>
              ) : (
                <>
                  <motion.a
                    href="/signup"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-16 py-6 btn-gradient text-blue-700 rounded-4xl font-bold text-xl shadow-2xl transform transition-all duration-300 group relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      ✨ Get Started Free
                      <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </span>
                  </motion.a>
                  <motion.a
                    href="/login"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-16 py-6 glass border-2 border-blue-500 text-blue-600 rounded-4xl font-bold text-xl shadow-xl transform transition-all duration-300 hover:bg-blue-50 group"
                  >
                    <span className="flex items-center gap-3">
                      🔐 Sign In
                      <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                      </svg>
                    </span>
                  </motion.a>
                </>
              )}
            </div>
            
            {/* Enhanced Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <motion.div 
                className="card-glass rounded-4xl p-10 text-center scale-hover"
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-600 mb-3 animate-gradient">1000+</div>
                <div className="text-gray-600 font-medium text-lg">Interviews Scheduled</div>
                <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-sky-500 mx-auto mt-4 rounded-full"></div>
              </motion.div>
              <motion.div 
                className="card-glass rounded-4xl p-10 text-center scale-hover"
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-600 mb-3 animate-gradient">98%</div>
                <div className="text-gray-600 font-medium text-lg">Booking Success Rate</div>
                <div className="w-16 h-1 bg-gradient-to-r from-sky-500 to-blue-500 mx-auto mt-4 rounded-full"></div>
              </motion.div>
              <motion.div 
                className="card-glass rounded-4xl p-10 text-center scale-hover"
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-sky-700 mb-3 animate-gradient">50+</div>
                <div className="text-gray-600 font-medium text-lg">Companies Trust Us</div>
                <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-sky-600 mx-auto mt-4 rounded-full"></div>
              </motion.div>
            </div>
          </header>
        </div>
      </section>



      {/* Enhanced Features Section with Light Blue Theme */}
      <section className="py-40 px-8 bg-gradient-to-br from-blue-600 via-sky-600 to-blue-700 text-white relative overflow-hidden">
        {/* Enhanced Animated Background */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1-4 left-1-4 w-96 h-96 bg-gradient-to-r from-blue-300 to-sky-300 rounded-full opacity-20 animate-float blur-xl"></div>
          <div className="absolute bottom-1-4 right-1-4 w-80 h-80 bg-gradient-to-r from-sky-300 to-blue-400 rounded-full opacity-20 animate-float-slow blur-xl" style={{ animationDelay: '1.5s' }}></div>
          <div className="absolute top-1-2 left-1-2 w-64 h-64 bg-gradient-to-r from-blue-200 to-sky-300 rounded-full opacity-15 animate-float blur-lg" style={{ animationDelay: '3s' }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div 
            className="fade-in-card mb-24"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-7xl font-black mb-10 font-display">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-sky-100 animate-gradient">
                Everything You Need
              </span>
            </h2>
            <p className="text-3xl text-sky-100 mb-16 max-w-5xl mx-auto font-light leading-relaxed">
              Complete interview scheduling solution with advanced features
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              {
                icon: '🎯',
                title: 'Smart Availability',
                description: 'AI-powered scheduling with custom time slots, buffers, and intelligent conflict resolution',
                delay: 0
              },
              {
                icon: '📧',
                title: 'Auto Notifications',
                description: 'Automated email reminders, confirmations, and follow-ups with customizable templates',
                delay: 0.2
              },
              {
                icon: '🌐',
                title: 'Public Booking',
                description: 'Beautiful, branded booking pages with real-time availability and seamless candidate experience',
                delay: 0.4
              },
              {
                icon: '📊',
                title: 'Advanced Analytics',
                description: 'Comprehensive insights with booking trends, success rates, and performance metrics',
                delay: 0.6
              }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                className="glass-dark-heavy rounded-4xl p-10 scale-hover"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: feature.delay, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -15, scale: 1.02 }}
              >
                <div className="text-7xl mb-8 animate-float" style={{ animationDelay: `${feature.delay}s` }}>{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-6 text-white font-display">
                  {feature.title}
                </h3>
                <p className="text-sky-100 leading-relaxed text-lg">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
          
          {/* Additional Features */}
          <motion.div 
            className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-10"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            {[
              { icon: '📅', title: 'Calendar Integration', desc: 'Google Calendar, Outlook, and more' },
              { icon: '🔒', title: 'Enterprise Security', desc: 'End-to-end encryption and GDPR compliance' },
              { icon: '⚡', title: 'Lightning Fast', desc: 'Sub-second loading times worldwide' }
            ].map((item, index) => (
              <motion.div 
                key={index}
                className="glass-dark rounded-3xl p-8 text-center"
                whileHover={{ y: -10, scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-4xl mb-6 animate-bounce-soft">{item.icon}</div>
                <h4 className="text-xl font-semibold text-white mb-3 font-display">{item.title}</h4>
                <p className="text-blue-200 text-lg">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Enhanced Footer */}
      <footer className="text-center py-20 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-blue-400 to-sky-400 rounded-full animate-float"></div>
          <div className="absolute bottom-10 right-10 w-24 h-24 bg-gradient-to-r from-sky-400 to-blue-500 rounded-full animate-float-slow"></div>
        </div>
        <div className="max-w-5xl mx-auto px-8 relative z-10">
          <motion.div 
            className="text-3xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-sky-200 animate-gradient font-display">
              Interview Scheduler Pro
            </span>
          </motion.div>
          <motion.p 
            className="text-blue-800 mb-10 text-xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Built with ❤️ using React, TypeScript, and modern web technologies
          </motion.p>
          <motion.div 
            className="flex justify-center space-x-12 text-blue-800"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {['Privacy', 'Terms', 'Support'].map((link, index) => (
              <a 
                key={index}
                href="#" 
                className="hover:text-blue-600 transition-colors text-lg font-medium hover:scale-110 transform duration-300"
              >
                {link}
              </a>
            ))}
          </motion.div>
        </div>
      </footer>
    </div>
  );
};

function App() {
  // Initialize smooth scrolling
  useLenis();

  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  const hasValidGoogleConfig = googleClientId && googleClientId !== '';

  const AppContent = () => (
    <AuthProvider>
      <Router>
        <div className="App">
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#10B981',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 4000,
                iconTheme: {
                  primary: '#EF4444',
                  secondary: '#fff',
                },
              },
            }}
          />
          
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/book/:slug" element={<PublicBookingPage />} />
            
            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <DashboardPage />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/availability"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <AvailabilityPage />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
            
            {/* Placeholder routes for other pages */}
            <Route
              path="/calendar"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <CalendarPage />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/bookings"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <BookingsPage />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/analytics"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <AnalyticsPage />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/email-templates"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <EmailTemplatePage />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <SettingsPage />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
            
            {/* Catch-all route for 404s */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          </Suspense>
        </div>
      </Router>
    </AuthProvider>
  );

  return hasValidGoogleConfig ? (
    <ErrorBoundary>
      <GoogleOAuthProvider clientId={googleClientId}>
        <AppContent />
      </GoogleOAuthProvider>
    </ErrorBoundary>
  ) : (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}

export default App;
