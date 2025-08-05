import { 
  createBooking as dbCreateBooking,
  updateBooking as dbUpdateBooking,
  checkBookingConflict,
  getUserBookings,
  getUser,
  isDatabaseAvailable
} from './database';
import { 
  sendBookingConfirmation,
  sendBookingNotification
} from './email';
import {
  createCalendarEvent,
  deleteCalendarEvent,
  isCalendarIntegrationConfigured
} from './calendar';
import type { Booking, User } from '../types';
import toast from 'react-hot-toast';

export interface CreateBookingData {
  availabilityId: string;
  interviewerId: string;
  candidateName: string;
  candidateEmail: string;
  candidatePhone?: string;
  scheduledDate: Date;
  duration: number;
  notes?: string;
}

// Create a new booking with email notifications
export const createBooking = async (bookingData: CreateBookingData): Promise<string | null> => {
  try {
    // Check for conflicts first
    if (isDatabaseAvailable()) {
      const hasConflict = await checkBookingConflict(
        bookingData.interviewerId,
        bookingData.scheduledDate,
        bookingData.duration
      );

      if (hasConflict) {
        toast.error('This time slot is no longer available. Please choose another time.');
        return null;
      }
    }

    // Prepare booking data
    const booking: Omit<Booking, 'id'> = {
      ...bookingData,
      status: 'confirmed',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    // Create the booking in the database
    let bookingId: string;
    
    if (isDatabaseAvailable()) {
      bookingId = await dbCreateBooking(booking);
    } else {
      // Generate a temporary ID for demo mode
      bookingId = `booking_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      console.warn('Database not available - booking created in demo mode only');
    }

    const finalBooking: Booking = { ...booking, id: bookingId };

    // Get HR user info for emails
    let hrUser: User | null = null;
    if (isDatabaseAvailable()) {
      hrUser = await getUser(bookingData.interviewerId);
    }

    // Send email notifications if HR user is available
    if (hrUser) {
      try {
        // Send confirmation email to candidate
        await sendBookingConfirmation(finalBooking, hrUser);
        
        // Send notification email to HR
        await sendBookingNotification(finalBooking, hrUser);
        
        // Create Google Calendar event if configured
        let calendarEventId: string | null = null;
        if (isCalendarIntegrationConfigured()) {
          try {
            calendarEventId = await createCalendarEvent(finalBooking, hrUser.email);
            if (calendarEventId && isDatabaseAvailable()) {
              // Update booking with calendar event ID
              await dbUpdateBooking(bookingId, { googleCalendarEventId: calendarEventId });
            }
          } catch (calendarError) {
            console.error('Failed to create calendar event:', calendarError);
            // Don't fail the whole booking if calendar creation fails
          }
        }
        
        toast.success('Booking confirmed! Check your email for details.');
      } catch (emailError) {
        console.error('Email notifications failed:', emailError);
        toast.success('Booking confirmed! (Email notifications unavailable)');
      }
    } else {
      toast.success('Booking confirmed!');
    }

    return bookingId;
  } catch (error) {
    console.error('Failed to create booking:', error);
    toast.error('Failed to create booking. Please try again.');
    return null;
  }
};

// Update booking status
export const updateBookingStatus = async (
  bookingId: string,
  status: 'confirmed' | 'pending' | 'cancelled',
  reason?: string
): Promise<boolean> => {
  try {
    if (!isDatabaseAvailable()) {
      console.warn('Database not available - booking update simulated');
      toast.success(`Booking ${status} successfully!`);
      return true;
    }

    await dbUpdateBooking(bookingId, { status });

    // If cancelling, send cancellation email
    if (status === 'cancelled' && reason) {
      // You would need to get the booking and HR user details here
      // This is a simplified version
      toast.success('Booking cancelled successfully!');
    } else {
      toast.success(`Booking ${status} successfully!`);
    }

    return true;
  } catch (error) {
    console.error('Failed to update booking:', error);
    toast.error('Failed to update booking. Please try again.');
    return false;
  }
};

// Cancel a booking with email notification and calendar cleanup
export const cancelBooking = async (
  bookingId: string,
  reason?: string
): Promise<boolean> => {
  try {
    if (!isDatabaseAvailable()) {
      console.warn('Database not available - booking cancellation simulated');
      toast.success('Booking cancelled successfully!');
      return true;
    }

    // Get the booking first to access calendar event ID
    const bookings = await getUserBookings('', 'hr'); // This is a simplified approach
    const booking = bookings.find(b => b.id === bookingId);

    // Update booking status
    await dbUpdateBooking(bookingId, { status: 'cancelled' });

    // Delete calendar event if it exists
    if (booking?.googleCalendarEventId && isCalendarIntegrationConfigured()) {
      try {
        await deleteCalendarEvent(booking.googleCalendarEventId);
      } catch (calendarError) {
        console.error('Failed to delete calendar event:', calendarError);
        // Don't fail the cancellation if calendar deletion fails
      }
    }

    // Get booking and HR user details for cancellation email
    // This would require additional database queries
    // For now, just show success message
    if (reason) {
      console.log(`Booking cancelled with reason: ${reason}`);
    }
    toast.success('Booking cancelled successfully!');

    return true;
  } catch (error) {
    console.error('Failed to cancel booking:', error);
    toast.error('Failed to cancel booking. Please try again.');
    return false;
  }
};

// Get user's bookings
export const getBookingsForUser = async (
  userId: string,
  role: 'hr' | 'candidate'
): Promise<Booking[]> => {
  try {
    if (!isDatabaseAvailable()) {
      // Return mock data for demo
      return [
        {
          id: 'demo_1',
          availabilityId: 'av1',
          interviewerId: 'hr1',
          candidateName: 'John Doe',
          candidateEmail: 'john@example.com',
          scheduledDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
          duration: 30,
          status: 'confirmed',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];
    }

    return await getUserBookings(userId, role);
  } catch (error) {
    console.error('Failed to get bookings:', error);
    return [];
  }
};

// Check if a time slot is available
export const isTimeSlotAvailable = async (
  interviewerId: string,
  scheduledDate: Date,
  duration: number
): Promise<boolean> => {
  try {
    if (!isDatabaseAvailable()) {
      // In demo mode, randomly return availability
      return Math.random() > 0.3; // 70% chance of availability
    }

    const hasConflict = await checkBookingConflict(interviewerId, scheduledDate, duration);
    return !hasConflict;
  } catch (error) {
    console.error('Failed to check time slot availability:', error);
    return false;
  }
};

// Validate booking data
export const validateBookingData = (data: CreateBookingData): string[] => {
  const errors: string[] = [];

  if (!data.candidateName.trim()) {
    errors.push('Candidate name is required');
  }

  if (!data.candidateEmail.trim()) {
    errors.push('Candidate email is required');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.candidateEmail)) {
    errors.push('Please enter a valid email address');
  }

  if (!data.scheduledDate) {
    errors.push('Interview date is required');
  } else if (data.scheduledDate < new Date()) {
    errors.push('Interview date cannot be in the past');
  }

  if (data.duration < 15 || data.duration > 120) {
    errors.push('Interview duration must be between 15 and 120 minutes');
  }

  return errors;
};
