import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  Users, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Home,
  Clock,
  BarChart3,
  Mail,
  User,
  Building,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import './DashboardLayout.css';
import './MobileNavigation.css';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { currentUser, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Check for mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024) {
        setSidebarCollapsed(false); // Always expanded on mobile when open
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close mobile sidebar when route changes
  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  }, [location.pathname, isMobile]);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Successfully logged out');
      navigate('/login');
    } catch (error) {
      toast.error('Failed to log out');
    }
  };

  const navigationItems = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: Home,
      roles: ['hr', 'candidate', 'admin']
    },
    {
      name: 'Calendar',
      href: '/calendar',
      icon: Calendar,
      roles: ['hr', 'candidate', 'admin']
    },
    {
      name: 'Availability',
      href: '/availability',
      icon: Clock,
      roles: ['hr', 'admin']
    },
    {
      name: 'Bookings',
      href: '/bookings',
      icon: Users,
      roles: ['hr', 'candidate', 'admin']
    },
    {
      name: 'Analytics',
      href: '/analytics',
      icon: BarChart3,
      roles: ['hr', 'admin']
    },
    {
      name: 'Email Templates',
      href: '/email-templates',
      icon: Mail,
      roles: ['hr', 'admin']
    },
    {
      name: 'Settings',
      href: '/settings',
      icon: Settings,
      roles: ['hr', 'candidate', 'admin']
    }
  ];

  const filteredNavigation = navigationItems.filter(item => 
    item.roles.includes(currentUser?.role || 'candidate')
  );

  return (
    <div className="dashboard-layout">
      {/* Animated Background Elements */}
      <div className="dashboard-layout__background">
        <div className="dashboard-layout__bg-element-1"></div>
        <div className="dashboard-layout__bg-element-2"></div>
      </div>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="dashboard-layout__sidebar-overlay lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ 
          x: isMobile ? (sidebarOpen ? 0 : -320) : 0,
          width: isMobile ? 320 : (sidebarCollapsed ? 80 : 320)
        }}
        transition={{ 
          type: 'spring', 
          damping: 20,
          stiffness: 300
        }}
        className={`dashboard-layout__sidebar glass ${
          sidebarCollapsed && !isMobile ? 'dashboard-layout__sidebar--collapsed' : ''
        }`}
      >
        <div className="dashboard-layout__sidebar-content">
          <div className="dashboard-layout__sidebar-header">
            <div className="dashboard-layout__logo">
              <div className="dashboard-layout__logo-icon">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              {(!sidebarCollapsed || isMobile) && (
                <motion.div 
                  className="dashboard-layout__logo-text"
                  initial={false}
                  animate={{ opacity: sidebarCollapsed && !isMobile ? 0 : 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <h2>Interview</h2>
                  <p>Scheduler</p>
                </motion.div>
              )}
            </div>
            
            {/* Mobile close button */}
            {isMobile && (
              <button
                onClick={() => setSidebarOpen(false)}
                className="dashboard-layout__close-btn"
              >
                <X className="w-5 h-5" />
              </button>
            )}
            
            {/* Desktop collapse toggle */}
            {!isMobile && (
              <button
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="dashboard-layout__collapse-btn"
              >
                {sidebarCollapsed ? (
                  <ChevronRight className="w-5 h-5" />
                ) : (
                  <ChevronLeft className="w-5 h-5" />
                )}
              </button>
            )}
          </div>

          {/* User Profile Section - only show when expanded or on mobile */}
          <AnimatePresence>
            {(!sidebarCollapsed || isMobile) && (
              <motion.div 
                className="dashboard-layout__profile-section"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="dashboard-layout__profile">
                  <div className="dashboard-layout__profile-avatar">
                    {currentUser?.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="dashboard-layout__profile-info">
                    <p className="dashboard-layout__profile-name">
                      {currentUser?.name}
                    </p>
                    <p className="dashboard-layout__profile-email">
                      {currentUser?.email}
                    </p>
                    <div className="dashboard-layout__role-badge">
                      <span className={`${
                        currentUser?.role === 'hr' 
                          ? 'dashboard-layout__role-badge--hr' 
                          : 'dashboard-layout__role-badge--candidate'
                      }`}>
                        {currentUser?.role === 'hr' ? '👔 HR Manager' : '👤 Candidate'}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Scrollable Navigation */}
          <div className="dashboard-layout__nav">
            <nav className="dashboard-layout__nav-list">
              {filteredNavigation.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <motion.div
                    key={item.name}
                    whileHover={{ x: sidebarCollapsed && !isMobile ? 0 : 4 }}
                    whileTap={{ scale: 0.98 }}
                    className="dashboard-layout__nav-item"
                  >
                    <Link
                      to={item.href}
                      className={`dashboard-layout__nav-link ${
                        isActive
                          ? 'dashboard-layout__nav-link--active'
                          : 'dashboard-layout__nav-link--inactive'
                      } ${sidebarCollapsed && !isMobile ? 'dashboard-layout__nav-link--collapsed' : ''}`}
                      onClick={() => isMobile && setSidebarOpen(false)}
                      title={sidebarCollapsed && !isMobile ? item.name : undefined}
                    >
                      <div className={`dashboard-layout__nav-icon ${
                        isActive 
                          ? 'dashboard-layout__nav-icon--active' 
                          : 'dashboard-layout__nav-icon--inactive'
                      }`}>
                        <item.icon className="w-5 h-5" />
                      </div>
                      {(!sidebarCollapsed || isMobile) && (
                        <motion.span
                          initial={false}
                          animate={{ opacity: sidebarCollapsed && !isMobile ? 0 : 1 }}
                          transition={{ duration: 0.2 }}
                        >
                          {item.name}
                        </motion.span>
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
          </div>

          {/* User section - compact version for collapsed state */}
          <div className="dashboard-layout__user-section">
            {sidebarCollapsed && !isMobile ? (
              /* Collapsed user section */
              <div className="dashboard-layout__user-section-collapsed">
                <div 
                  className="dashboard-layout__user-avatar-collapsed"
                  title={currentUser?.name}
                >
                  {currentUser?.avatar ? (
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                    />
                  ) : (
                    <User className="w-5 h-5 text-white" />
                  )}
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleLogout}
                  className="dashboard-layout__logout-btn-collapsed"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </motion.button>
              </div>
            ) : (
              /* Expanded user section */
              <>
                <div className="dashboard-layout__user-info">
                  <div className="dashboard-layout__user-avatar">
                    {currentUser?.avatar ? (
                      <img
                        src={currentUser.avatar}
                        alt={currentUser.name}
                      />
                    ) : (
                      <User className="w-5 h-5 text-white" />
                    )}
                  </div>
                  <div className="dashboard-layout__user-details">
                    <p className="dashboard-layout__user-name">
                      {currentUser?.name}
                    </p>
                    <p className="dashboard-layout__user-role">
                      {currentUser?.role === 'hr' ? 'HR Manager' : 'Candidate'}
                    </p>
                  </div>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleLogout}
                  className="dashboard-layout__logout-btn"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Sign Out</span>
                </motion.button>
              </>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Main content */}
      <motion.div 
        className="dashboard-layout__main"
        animate={{ 
          paddingLeft: isMobile ? 0 : (sidebarCollapsed ? 80 : 320)
        }}
        transition={{ 
          type: 'spring', 
          damping: 20,
          stiffness: 300
        }}
      >
        {/* Top bar */}
        <header className="dashboard-layout__header">
          <div className="dashboard-layout__header-content">
            <div className="dashboard-layout__header-left">
              <button
                onClick={() => setSidebarOpen(true)}
                className="dashboard-layout__menu-btn lg:hidden"
              >
                <Menu className="w-5 h-5" />
              </button>
              <h1 className="dashboard-layout__page-title">
                {filteredNavigation.find(item => item.href === location.pathname)?.name || 'Dashboard'}
              </h1>
            </div>

            <div className="dashboard-layout__header-right">
              {/* Role badge */}
              <div className="dashboard-layout__header-role-badge hidden sm:flex">
                {currentUser?.role === 'hr' ? (
                  <>
                    <Building className="w-4 h-4" />
                    HR Manager
                  </>
                ) : (
                  <>
                    <User className="w-4 h-4" />
                    Candidate
                  </>
                )}
              </div>

              {/* User avatar */}
              <div className="dashboard-layout__header-avatar">
                {currentUser?.avatar ? (
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                  />
                ) : (
                  <User className="w-4 h-4 text-white" />
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="dashboard-layout__content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </motion.div>
    </div>
  );
};

export default DashboardLayout; 