// User types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'hr' | 'candidate' | 'admin';
  avatar?: string;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}

// Interview types
export interface Interview {
  id: string;
  title: string;
  description?: string;
  interviewerId: string;
  candidateId?: string;
  candidateName?: string;
  candidateEmail?: string;
  scheduledDate: Date;
  duration: number; // in minutes
  status: 'scheduled' | 'completed' | 'cancelled' | 'pending';
  meetingLink?: string;
  notes?: string;
  googleCalendarEventId?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Availability types
export interface Availability {
  id: string;
  userId: string;
  date: Date;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  maxInterviews?: number;
  bufferBefore?: number; // minutes
  bufferAfter?: number; // minutes
  createdAt: Date;
  updatedAt: Date;
}

// Availability settings
export interface AvailabilitySettings {
  id: string;
  userId: string;
  interviewDuration: number; // minutes (15, 30, 60)
  maxInterviewsPerDay: number;
  bufferBefore: number; // minutes
  bufferAfter: number; // minutes
  workingHours: {
    start: string; // "09:00"
    end: string; // "17:00"
  };
  workingDays: number[]; // [1,2,3,4,5] for Monday-Friday
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}

// Booking types
export interface Booking {
  id: string;
  availabilityId: string;
  interviewerId: string;
  candidateName: string;
  candidateEmail: string;
  candidatePhone?: string;
  scheduledDate: Date;
  duration: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  notes?: string;
  googleCalendarEventId?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Calendar event types
export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  resource?: any;
}

// Email template types
export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  type: 'confirmation' | 'reminder' | 'cancellation';
  createdAt: Date;
  updatedAt: Date;
}

// Notification types
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: Date;
}

// Public booking page types
export interface PublicBookingPage {
  id: string;
  userId: string;
  slug: string; // e.g., "anton"
  title: string;
  description?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Timezone types
export interface TimezoneInfo {
  value: string;
  label: string;
  offset: string;
}

// Form types
export interface BookingFormData {
  candidateName: string;
  candidateEmail: string;
  candidatePhone?: string;
  notes?: string;
}

// Dashboard stats
export interface DashboardStats {
  totalBookings: number;
  upcomingBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  totalAvailability: number;
  bookingRate: number; // percentage
}
