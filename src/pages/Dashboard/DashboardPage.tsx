import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Users, 
  Clock, 
  TrendingUp, 
  Plus, 
  Eye,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import type { DashboardStats, Booking } from '../../types';
import { format } from 'date-fns';
import { getBookingsForUser } from '../../services/bookingService';
import { isDatabaseAvailable } from '../../services/database';
import SidebarDemo from '../../components/SidebarDemo/SidebarDemo';
import './DashboardPage.css';

const DashboardPage: React.FC = () => {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState<DashboardStats>({
    totalBookings: 0,
    upcomingBookings: 0,
    completedBookings: 0,
    cancelledBookings: 0,
    totalAvailability: 0,
    bookingRate: 0
  });
  const [recentBookings, setRecentBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      if (!currentUser) return;

      try {
        if (isDatabaseAvailable() && currentUser.role === 'hr') {
          // Load real booking data
          const bookings = await getBookingsForUser(currentUser.id, 'hr');
          setRecentBookings(bookings.slice(0, 5)); // Show only recent 5

          // Calculate stats from real data
          const now = new Date();
          const upcomingBookings = bookings.filter(b => 
            new Date(b.scheduledDate) > now && b.status === 'confirmed'
          ).length;
          const completedBookings = bookings.filter(b => b.status === 'confirmed' && 
            new Date(b.scheduledDate) < now
          ).length;
          const cancelledBookings = bookings.filter(b => b.status === 'cancelled').length;
          const totalBookings = bookings.length;
          const bookingRate = totalBookings > 0 ? (completedBookings / totalBookings) * 100 : 0;

          setStats({
            totalBookings,
            upcomingBookings,
            completedBookings,
            cancelledBookings,
            totalAvailability: 12, // This would need availability calculation
            bookingRate: Math.round(bookingRate * 10) / 10
          });
        } else {
          // Fallback to mock data
          setStats({
            totalBookings: 24,
            upcomingBookings: 8,
            completedBookings: 14,
            cancelledBookings: 2,
            totalAvailability: 12,
            bookingRate: 85.7
          });
          setRecentBookings([
            {
              id: '1',
              availabilityId: 'av1',
              interviewerId: 'hr1',
              candidateName: 'John Doe',
              candidateEmail: 'john@example.com',
              scheduledDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
              duration: 30,
              status: 'confirmed',
              createdAt: new Date(),
              updatedAt: new Date()
            },
            {
              id: '2',
              availabilityId: 'av2',
              interviewerId: 'hr1',
              candidateName: 'Jane Smith',
              candidateEmail: 'jane@example.com',
              scheduledDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // Day after tomorrow
              duration: 60,
              status: 'pending',
              createdAt: new Date(),
              updatedAt: new Date()
            }
          ]);
        }
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
        // Keep loading with fallback data if error occurs
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [currentUser]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'pending':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const statCards = [
    {
      title: 'Total Bookings',
      value: stats.totalBookings,
      icon: Calendar,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-gradient-to-br from-blue-50 to-cyan-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Upcoming',
      value: stats.upcomingBookings,
      icon: Clock,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Completed',
      value: stats.completedBookings,
      icon: CheckCircle,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-gradient-to-br from-purple-50 to-pink-50',
      textColor: 'text-purple-600'
    },
    {
      title: 'Booking Rate',
      value: `${stats.bookingRate}%`,
      icon: TrendingUp,
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-gradient-to-br from-orange-50 to-red-50',
      textColor: 'text-orange-600'
    }
  ];

  if (loading) {
    return (
      <div className="dashboard-page__loading">
        <div className="dashboard-page__loading-spinner" />
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="dashboard-page__welcome"
      >
        <div className="dashboard-page__welcome-bg dashboard-page__welcome-bg--1"></div>
        <div className="dashboard-page__welcome-bg dashboard-page__welcome-bg--2"></div>
        <div className="dashboard-page__welcome-content">
          <h1 className="dashboard-page__welcome-title">
            Welcome back, {currentUser?.name}! 👋
          </h1>
          <p className="dashboard-page__welcome-subtitle">
            Here's what's happening with your interview schedule today.
          </p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="dashboard-page__stats-grid">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`dashboard-page__stat-card dashboard-page__stat-card--${stat.title.toLowerCase().replace(' ', '-')}`}
          >
            <div className="dashboard-page__stat-card-content">
              <div className="dashboard-page__stat-card-info">
                <p className="dashboard-page__stat-card-title">
                  {stat.title}
                </p>
                <p className="dashboard-page__stat-card-value">
                  {stat.value}
                </p>
              </div>
              <div className={`dashboard-page__stat-card-icon dashboard-page__stat-card-icon--${stat.title.toLowerCase().replace(' ', '-')}`}>
                <stat.icon className="dashboard-page__stat-card-icon-svg" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      {currentUser?.role === 'hr' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="dashboard-page__quick-actions-section"
        >
          <h2 className="dashboard-page__quick-actions-title">
            ⚡ Quick Actions
          </h2>
          <div className="dashboard-page__quick-actions-grid">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="dashboard-page__quick-action-btn dashboard-page__quick-action-btn--blue"
            >
              <div className="dashboard-page__quick-action-icon">
                <Plus className="dashboard-page__quick-action-icon-svg" />
              </div>
              <span className="dashboard-page__quick-action-text">Add Availability</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="dashboard-page__quick-action-btn dashboard-page__quick-action-btn--green"
            >
              <div className="dashboard-page__quick-action-icon">
                <Calendar className="dashboard-page__quick-action-icon-svg" />
              </div>
              <span className="dashboard-page__quick-action-text">View Calendar</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="dashboard-page__quick-action-btn dashboard-page__quick-action-btn--purple"
            >
              <div className="dashboard-page__quick-action-icon">
                <Users className="dashboard-page__quick-action-icon-svg" />
              </div>
              <span className="dashboard-page__quick-action-text">Manage Bookings</span>
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Recent Bookings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="dashboard-page__recent-bookings"
      >
        <div className="dashboard-page__recent-bookings-header">
          <div className="dashboard-page__recent-bookings-header-content">
            <h2 className="dashboard-page__recent-bookings-title">Recent Bookings</h2>
            <button className="dashboard-page__view-all-btn">
              View All
            </button>
          </div>
        </div>
        
        <div className="dashboard-page__bookings-list">
          {recentBookings.map((booking, index) => (
            <motion.div
              key={booking.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="dashboard-page__booking-item"
            >
              <div className="dashboard-page__booking-item-content">
                <div className="dashboard-page__booking-item-left">
                  <div className="dashboard-page__booking-item-avatar">
                    <Users className="dashboard-page__booking-item-avatar-icon" />
                  </div>
                  <div className="dashboard-page__booking-item-info">
                    <h3 className="dashboard-page__booking-item-name">
                      {booking.candidateName}
                    </h3>
                    <p className="dashboard-page__booking-item-date">
                      {format(booking.scheduledDate, 'MMM dd, yyyy • h:mm a')}
                    </p>
                  </div>
                </div>
                
                <div className="dashboard-page__booking-item-right">
                  <span className={`dashboard-page__booking-status dashboard-page__booking-status--${booking.status}`}>
                    {getStatusIcon(booking.status)}
                    <span className="dashboard-page__booking-status-text">{booking.status}</span>
                  </span>
                  <button className="dashboard-page__booking-item-view-btn">
                    <Eye className="dashboard-page__booking-item-view-icon" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Calendar Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="dashboard-page__calendar-preview"
      >
        <div className="dashboard-page__calendar-preview-header">
          <h2 className="dashboard-page__calendar-preview-title">Today's Schedule</h2>
          <button className="dashboard-page__view-all-btn">
            View Calendar
          </button>
        </div>
        
        <div className="dashboard-page__calendar-empty">
          <Calendar className="dashboard-page__calendar-empty-icon" />
          <p className="dashboard-page__calendar-empty-title">No interviews scheduled for today</p>
          <p className="dashboard-page__calendar-empty-subtitle">You're all caught up!</p>
        </div>
      </motion.div>

      {/* Sidebar Demo Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="dashboard-page__sidebar-demo-section"
      >
        <SidebarDemo />
      </motion.div>
    </div>
  );
};

export default DashboardPage; 