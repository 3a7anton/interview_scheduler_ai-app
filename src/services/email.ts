import emailjs from '@emailjs/browser';
import { format } from 'date-fns';
import type { Booking, User } from '../types';

// Check if EmailJS is configured
export const isEmailServiceConfigured = () => {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  
  return serviceId && templateId && publicKey && 
    serviceId !== 'your_emailjs_service_id_here' &&
    templateId !== 'your_emailjs_template_id_here' &&
    publicKey !== 'your_emailjs_public_key_here';
};

// Email template data interfaces
interface BookingConfirmationData {
  candidate_name: string;
  candidate_email: string;
  interviewer_name: string;
  interviewer_email: string;
  interview_date: string;
  interview_time: string;
  interview_duration: string;
  booking_id: string;
  additional_notes?: string;
}

interface BookingNotificationData {
  interviewer_name: string;
  interviewer_email: string;
  candidate_name: string;
  candidate_email: string;
  candidate_phone?: string;
  interview_date: string;
  interview_time: string;
  interview_duration: string;
  booking_id: string;
  candidate_notes?: string;
}

// Send booking confirmation email to candidate
export const sendBookingConfirmation = async (
  booking: Booking,
  hrUser: User
): Promise<boolean> => {
  if (!isEmailServiceConfigured()) {
    console.warn('EmailJS not configured, skipping confirmation email');
    return false;
  }

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const templateData: BookingConfirmationData = {
    candidate_name: booking.candidateName,
    candidate_email: booking.candidateEmail,
    interviewer_name: hrUser.name,
    interviewer_email: hrUser.email,
    interview_date: format(booking.scheduledDate, 'EEEE, MMMM dd, yyyy'),
    interview_time: format(booking.scheduledDate, 'h:mm a'),
    interview_duration: `${booking.duration} minutes`,
    booking_id: booking.id,
    additional_notes: booking.notes || 'No additional notes provided.'
  };

  try {
    await emailjs.send(
      serviceId,
      templateId,
      {
        to_email: booking.candidateEmail,
        to_name: booking.candidateName,
        from_name: hrUser.name,
        from_email: hrUser.email,
        subject: `Interview Confirmed - ${format(booking.scheduledDate, 'MMM dd, yyyy')}`,
        message: `Your interview has been confirmed for ${templateData.interview_date} at ${templateData.interview_time}.`,
        // Include all template data
        ...templateData,
        reply_to: hrUser.email
      },
      publicKey
    );

    console.log('Booking confirmation email sent successfully');
    return true;
  } catch (error) {
    console.error('Failed to send booking confirmation email:', error);
    return false;
  }
};

// Send booking notification email to HR
export const sendBookingNotification = async (
  booking: Booking,
  hrUser: User
): Promise<boolean> => {
  if (!isEmailServiceConfigured()) {
    console.warn('EmailJS not configured, skipping notification email');
    return false;
  }

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const templateData: BookingNotificationData = {
    interviewer_name: hrUser.name,
    interviewer_email: hrUser.email,
    candidate_name: booking.candidateName,
    candidate_email: booking.candidateEmail,
    candidate_phone: booking.candidatePhone,
    interview_date: format(booking.scheduledDate, 'EEEE, MMMM dd, yyyy'),
    interview_time: format(booking.scheduledDate, 'h:mm a'),
    interview_duration: `${booking.duration} minutes`,
    booking_id: booking.id,
    candidate_notes: booking.notes || 'No additional notes provided.'
  };

  try {
    await emailjs.send(
      serviceId,
      templateId,
      {
        to_email: hrUser.email,
        to_name: hrUser.name,
        from_name: 'Interview Scheduler',
        from_email: 'noreply@interviewscheduler.com',
        subject: `New Interview Booking - ${booking.candidateName}`,
        message: `New interview booking from ${booking.candidateName} for ${templateData.interview_date} at ${templateData.interview_time}.`,
        // Include all template data
        ...templateData,
        reply_to: booking.candidateEmail
      },
      publicKey
    );

    console.log('Booking notification email sent successfully');
    return true;
  } catch (error) {
    console.error('Failed to send booking notification email:', error);
    return false;
  }
};

// Send booking cancellation email
export const sendBookingCancellation = async (
  booking: Booking,
  hrUser: User,
  reason?: string
): Promise<boolean> => {
  if (!isEmailServiceConfigured()) {
    console.warn('EmailJS not configured, skipping cancellation email');
    return false;
  }

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  try {
    await emailjs.send(
      serviceId,
      templateId,
      {
        to_email: booking.candidateEmail,
        to_name: booking.candidateName,
        from_name: hrUser.name,
        from_email: hrUser.email,
        subject: `Interview Cancelled - ${format(booking.scheduledDate, 'MMM dd, yyyy')}`,
        message: `Your interview scheduled for ${format(booking.scheduledDate, 'EEEE, MMMM dd, yyyy')} at ${format(booking.scheduledDate, 'h:mm a')} has been cancelled.${reason ? ` Reason: ${reason}` : ''}`,
        candidate_name: booking.candidateName,
        interviewer_name: hrUser.name,
        interview_date: format(booking.scheduledDate, 'EEEE, MMMM dd, yyyy'),
        interview_time: format(booking.scheduledDate, 'h:mm a'),
        cancellation_reason: reason || 'No reason provided',
        booking_id: booking.id,
        reply_to: hrUser.email
      },
      publicKey
    );

    console.log('Booking cancellation email sent successfully');
    return true;
  } catch (error) {
    console.error('Failed to send booking cancellation email:', error);
    return false;
  }
};

// Send reminder email (could be used with a cron job or scheduled function)
export const sendBookingReminder = async (
  booking: Booking,
  hrUser: User,
  reminderType: '24h' | '1h' = '24h'
): Promise<boolean> => {
  if (!isEmailServiceConfigured()) {
    console.warn('EmailJS not configured, skipping reminder email');
    return false;
  }

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const timeframe = reminderType === '24h' ? '24 hours' : '1 hour';

  try {
    await emailjs.send(
      serviceId,
      templateId,
      {
        to_email: booking.candidateEmail,
        to_name: booking.candidateName,
        from_name: hrUser.name,
        from_email: hrUser.email,
        subject: `Interview Reminder - ${format(booking.scheduledDate, 'MMM dd, yyyy')}`,
        message: `This is a reminder that your interview with ${hrUser.name} is scheduled for ${format(booking.scheduledDate, 'EEEE, MMMM dd, yyyy')} at ${format(booking.scheduledDate, 'h:mm a')} (in ${timeframe}).`,
        candidate_name: booking.candidateName,
        interviewer_name: hrUser.name,
        interview_date: format(booking.scheduledDate, 'EEEE, MMMM dd, yyyy'),
        interview_time: format(booking.scheduledDate, 'h:mm a'),
        reminder_type: timeframe,
        booking_id: booking.id,
        reply_to: hrUser.email
      },
      publicKey
    );

    console.log(`Booking reminder email (${reminderType}) sent successfully`);
    return true;
  } catch (error) {
    console.error(`Failed to send booking reminder email (${reminderType}):`, error);
    return false;
  }
};

// Test email functionality
export const sendTestEmail = async (
  fromName: string,
  fromEmail: string,
  toEmail: string,
  subject: string,
  message: string
): Promise<boolean> => {
  if (!isEmailServiceConfigured()) {
    throw new Error('EmailJS not configured');
  }

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  try {
    await emailjs.send(
      serviceId,
      templateId,
      {
        from_name: fromName,
        from_email: fromEmail,
        to_email: toEmail,
        subject: subject,
        message: message,
        reply_to: fromEmail
      },
      publicKey
    );

    return true;
  } catch (error) {
    console.error('Failed to send test email:', error);
    throw error;
  }
};
