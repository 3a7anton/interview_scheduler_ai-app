import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  User, 
  Mail, 
  AlertCircle,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { getUserBookings, updateBooking, isDatabaseAvailable } from '../../services/database';
import { sendBookingCancellation } from '../../services/email';
import type { Booking } from '../../types';
import { toast } from 'react-hot-toast';
import './BookingsPage.css';

const BookingsPage: React.FC = () => {
  const { currentUser } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');

  useEffect(() => {
    loadBookings();
  }, [currentUser]);

  const loadBookings = async () => {
    if (!currentUser) return;

    try {
      if (isDatabaseAvailable()) {
        const userBookings = await getUserBookings(currentUser.id, currentUser.role as 'hr' | 'candidate');
        setBookings(userBookings);
      } else {
        // Mock data for demonstration
        setBookings([
          {
            id: '1',
            availabilityId: 'av1',
            interviewerId: 'hr1',
            candidateName: currentUser.name,
            candidateEmail: currentUser.email,
            scheduledDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
            duration: 30,
            status: 'confirmed',
            createdAt: new Date(),
            updatedAt: new Date()
          },
          {
            id: '2',
            availabilityId: 'av2', 
            interviewerId: 'hr1',
            candidateName: currentUser.name,
            candidateEmail: currentUser.email,
            scheduledDate: new Date(Date.now() - 24 * 60 * 60 * 1000),
            duration: 60,
            status: 'confirmed', // Past confirmed booking
            createdAt: new Date(),
            updatedAt: new Date()
          }
        ]);
      }
    } catch (error) {
      console.error('Failed to load bookings:', error);
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (booking: Booking) => {
    setSelectedBooking(booking);
    setShowCancelModal(true);
  };

  const confirmCancellation = async () => {
    if (!selectedBooking || !currentUser) return;

    try {
      if (isDatabaseAvailable()) {
        await updateBooking(selectedBooking.id, { status: 'cancelled' });
        await sendBookingCancellation(selectedBooking, currentUser);
        toast.success('Booking cancelled successfully');
        await loadBookings();
      } else {
        // Mock cancellation
        setBookings(prev => 
          prev.map(b => 
            b.id === selectedBooking.id 
              ? { ...b, status: 'cancelled' }
              : b
          )
        );
        toast.success('Booking cancelled (demo mode)');
      }
    } catch (error) {
      console.error('Failed to cancel booking:', error);
      toast.error('Failed to cancel booking');
    } finally {
      setShowCancelModal(false);
      setSelectedBooking(null);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="bookings-page__status-icon bookings-page__status-icon--confirmed" />;
      case 'pending':
        return <Clock className="bookings-page__status-icon bookings-page__status-icon--pending" />;
      case 'cancelled':
        return <XCircle className="bookings-page__status-icon bookings-page__status-icon--cancelled" />;
      case 'completed':
        return <CheckCircle className="bookings-page__status-icon bookings-page__status-icon--completed" />;
      default:
        return <AlertCircle className="bookings-page__status-icon bookings-page__status-icon--default" />;
    }
  };

  const filteredBookings = bookings.filter(booking => {
    const now = new Date();
    const scheduledDate = new Date(booking.scheduledDate);
    
    switch (activeTab) {
      case 'upcoming':
        return booking.status === 'confirmed' && scheduledDate > now;
      case 'completed':
        return booking.status === 'confirmed' && scheduledDate < now;
      case 'cancelled':
        return booking.status === 'cancelled';
      default:
        return true;
    }
  });

  const upcomingCount = bookings.filter(b => {
    const now = new Date();
    return b.status === 'confirmed' && new Date(b.scheduledDate) > now;
  }).length;

  const completedCount = bookings.filter(b => 
    b.status === 'confirmed' && new Date(b.scheduledDate) < new Date()
  ).length;

  const cancelledCount = bookings.filter(b => b.status === 'cancelled').length;

  if (loading) {
    return (
      <div className="bookings-page__loading">
        <div className="bookings-page__loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="bookings-page">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bookings-page__header"
      >
        <h1 className="bookings-page__title">
          {currentUser?.role === 'hr' ? 'Interview Bookings' : 'My Bookings'}
        </h1>
        <p className="bookings-page__subtitle">
          {currentUser?.role === 'hr' 
            ? 'Manage and view all interview bookings' 
            : 'Track your scheduled interviews and manage bookings'
          }
        </p>
      </motion.div>

      {/* Tab Navigation */}
      <div className="bookings-page__tabs">
        <nav className="bookings-page__tab-nav">
          {[
            { key: 'upcoming', label: 'Upcoming', count: upcomingCount },
            { key: 'completed', label: 'Completed', count: completedCount },
            { key: 'cancelled', label: 'Cancelled', count: cancelledCount }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`bookings-page__tab ${
                activeTab === tab.key
                  ? 'bookings-page__tab--active'
                  : 'bookings-page__tab--inactive'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className={`bookings-page__tab-count ${
                  activeTab === tab.key
                    ? 'bookings-page__tab-count--active'
                    : 'bookings-page__tab-count--inactive'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Bookings List */}
      {filteredBookings.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bookings-page__empty-state"
        >
          <Calendar className="bookings-page__empty-icon" />
          <h3 className="bookings-page__empty-title">
            No {activeTab} bookings
          </h3>
          <p className="bookings-page__empty-description">
            {activeTab === 'upcoming' && "You don't have any upcoming interviews scheduled."}
            {activeTab === 'completed' && "You haven't completed any interviews yet."}
            {activeTab === 'cancelled' && "You don't have any cancelled bookings."}
          </p>
        </motion.div>
      ) : (
        <div className="bookings-page__list">
          {filteredBookings.map((booking, index) => (
            <motion.div
              key={booking.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bookings-page__card"
            >
              <div className="bookings-page__card-content">
                <div className="bookings-page__card-main">
                  <div className="bookings-page__card-status">
                    <div className="bookings-page__status-group">
                      {getStatusIcon(booking.status)}
                      <span className={`bookings-page__status-badge bookings-page__status-badge--${booking.status}`}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                    </div>
                    <div className="bookings-page__duration">
                      {booking.duration} minutes
                    </div>
                  </div>

                  <h3 className="bookings-page__card-title">
                    {currentUser?.role === 'hr' 
                      ? `Interview with ${booking.candidateName}`
                      : 'Interview Session'
                    }
                  </h3>

                  <div className="bookings-page__details">
                    <div className="bookings-page__detail-item">
                      <Calendar className="bookings-page__detail-icon" />
                      <span>
                        {new Date(booking.scheduledDate).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                    <div className="bookings-page__detail-item">
                      <Clock className="bookings-page__detail-icon" />
                      <span>
                        {new Date(booking.scheduledDate).toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    {currentUser?.role === 'hr' && (
                      <>
                        <div className="bookings-page__detail-item">
                          <User className="bookings-page__detail-icon" />
                          <span>{booking.candidateName}</span>
                        </div>
                        <div className="bookings-page__detail-item">
                          <Mail className="bookings-page__detail-icon" />
                          <span>{booking.candidateEmail}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Action Menu */}
                {booking.status === 'confirmed' && new Date(booking.scheduledDate) > new Date() && (
                  <div className="bookings-page__actions">
                    <button
                      onClick={() => handleCancelBooking(booking)}
                      className="bookings-page__cancel-btn"
                    >
                      <XCircle className="bookings-page__cancel-icon" />
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {showCancelModal && selectedBooking && (
        <div className="bookings-page__modal-overlay">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bookings-page__modal"
          >
            <div className="bookings-page__modal-header">
              <div className="bookings-page__modal-icon">
                <AlertCircle className="bookings-page__modal-alert-icon" />
              </div>
              <div>
                <h3 className="bookings-page__modal-title">Cancel Booking</h3>
                <p className="bookings-page__modal-subtitle">This action cannot be undone.</p>
              </div>
            </div>

            <div className="bookings-page__modal-content">
              <p className="bookings-page__modal-text">
                Are you sure you want to cancel this interview scheduled for{' '}
                <strong>
                  {new Date(selectedBooking.scheduledDate).toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </strong>
                ?
              </p>
            </div>

            <div className="bookings-page__modal-actions">
              <button
                onClick={() => setShowCancelModal(false)}
                className="bookings-page__modal-cancel"
              >
                Keep Booking
              </button>
              <button
                onClick={confirmCancellation}
                className="bookings-page__modal-confirm"
              >
                Cancel Booking
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default BookingsPage;
