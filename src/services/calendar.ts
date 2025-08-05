// Google Calendar Integration Service
// This service handles integration with Google Calendar for automatic event creation

import type { Booking } from '../types';

// Google Calendar API configuration
const GOOGLE_CALENDAR_CONFIG = {
  apiKey: import.meta.env.VITE_GOOGLE_CALENDAR_API_KEY || '',
  clientId: import.meta.env.VITE_GOOGLE_CALENDAR_CLIENT_ID || '',
  discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest'],
  scopes: 'https://www.googleapis.com/auth/calendar.events'
};

let isGoogleApiLoaded = false;
let isAuthorized = false;

/**
 * Check if Google Calendar integration is configured
 */
export const isCalendarIntegrationConfigured = (): boolean => {
  return !!(GOOGLE_CALENDAR_CONFIG.apiKey && GOOGLE_CALENDAR_CONFIG.clientId);
};

/**
 * Initialize Google Calendar API
 */
export const initializeGoogleCalendar = async (): Promise<boolean> => {
  if (!isCalendarIntegrationConfigured()) {
    console.warn('Google Calendar integration not configured');
    return false;
  }

  try {
    // Load Google API scripts
    if (!window.gapi) {
      await loadGoogleApiScript();
    }

    // Initialize gapi
    await new Promise<void>((resolve, reject) => {
      window.gapi.load('client:auth2', {
        callback: resolve,
        onerror: reject,
      });
    });

    // Initialize the client
    await window.gapi.client.init({
      apiKey: GOOGLE_CALENDAR_CONFIG.apiKey,
      clientId: GOOGLE_CALENDAR_CONFIG.clientId,
      discoveryDocs: GOOGLE_CALENDAR_CONFIG.discoveryDocs,
      scope: GOOGLE_CALENDAR_CONFIG.scopes
    });

    isGoogleApiLoaded = true;
    
    // Check if user is already signed in
    const authInstance = window.gapi.auth2.getAuthInstance();
    isAuthorized = authInstance.isSignedIn.get();
    
    return true;
  } catch (error) {
    console.error('Failed to initialize Google Calendar:', error);
    return false;
  }
};

/**
 * Load Google API script dynamically
 */
const loadGoogleApiScript = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (window.gapi) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://apis.google.com/js/api.js';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Google API script'));
    document.head.appendChild(script);
  });
};

/**
 * Authorize with Google Calendar
 */
export const authorizeGoogleCalendar = async (): Promise<boolean> => {
  if (!isGoogleApiLoaded) {
    await initializeGoogleCalendar();
  }

  if (!isGoogleApiLoaded) {
    return false;
  }

  try {
    const authInstance = window.gapi.auth2.getAuthInstance();
    
    if (!authInstance.isSignedIn.get()) {
      await authInstance.signIn();
    }
    
    isAuthorized = authInstance.isSignedIn.get();
    return isAuthorized;
  } catch (error) {
    console.error('Failed to authorize Google Calendar:', error);
    return false;
  }
};

/**
 * Sign out from Google Calendar
 */
export const signOutGoogleCalendar = async (): Promise<void> => {
  if (!isGoogleApiLoaded) {
    return;
  }

  try {
    const authInstance = window.gapi.auth2.getAuthInstance();
    await authInstance.signOut();
    isAuthorized = false;
  } catch (error) {
    console.error('Failed to sign out from Google Calendar:', error);
  }
};

/**
 * Create a calendar event for a booking
 */
export const createCalendarEvent = async (booking: Booking, interviewerEmail: string): Promise<string | null> => {
  if (!isCalendarIntegrationConfigured()) {
    console.warn('Google Calendar integration not configured');
    return null;
  }

  if (!isAuthorized) {
    const authorized = await authorizeGoogleCalendar();
    if (!authorized) {
      throw new Error('Google Calendar authorization required');
    }
  }

  try {
    const event = {
      summary: `Interview: ${booking.candidateName}`,
      description: `Interview session with ${booking.candidateName}\\n\\nCandidate Email: ${booking.candidateEmail}\\nDuration: ${booking.duration} minutes${booking.notes ? `\\n\\nNotes: ${booking.notes}` : ''}`,
      start: {
        dateTime: booking.scheduledDate.toISOString(),
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      },
      end: {
        dateTime: new Date(booking.scheduledDate.getTime() + booking.duration * 60000).toISOString(),
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      },
      attendees: [
        { email: interviewerEmail },
        { email: booking.candidateEmail }
      ],
      reminders: {
        useDefault: false,
        overrides: [
          { method: 'email', minutes: 24 * 60 }, // 1 day before
          { method: 'popup', minutes: 30 }       // 30 minutes before
        ]
      },
      conferenceData: {
        createRequest: {
          requestId: `interview-${booking.id}`,
          conferenceSolutionKey: {
            type: 'hangoutsMeet'
          }
        }
      }
    };

    const response = await window.gapi.client.calendar.events.insert({
      calendarId: 'primary',
      resource: event,
      conferenceDataVersion: 1
    });

    if (response.status === 200) {
      return response.result.id || null;
    } else {
      throw new Error('Failed to create calendar event');
    }
  } catch (error) {
    console.error('Failed to create calendar event:', error);
    throw error;
  }
};

/**
 * Update a calendar event
 */
export const updateCalendarEvent = async (
  eventId: string, 
  booking: Booking, 
  interviewerEmail: string
): Promise<boolean> => {
  if (!isCalendarIntegrationConfigured() || !isAuthorized) {
    return false;
  }

  try {
    const event = {
      summary: `Interview: ${booking.candidateName}`,
      description: `Interview session with ${booking.candidateName}\\n\\nCandidate Email: ${booking.candidateEmail}\\nDuration: ${booking.duration} minutes${booking.notes ? `\\n\\nNotes: ${booking.notes}` : ''}`,
      start: {
        dateTime: booking.scheduledDate.toISOString(),
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      },
      end: {
        dateTime: new Date(booking.scheduledDate.getTime() + booking.duration * 60000).toISOString(),
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      },
      attendees: [
        { email: interviewerEmail },
        { email: booking.candidateEmail }
      ]
    };

    const response = await window.gapi.client.calendar.events.update({
      calendarId: 'primary',
      eventId: eventId,
      resource: event
    });

    return response.status === 200;
  } catch (error) {
    console.error('Failed to update calendar event:', error);
    return false;
  }
};

/**
 * Delete a calendar event
 */
export const deleteCalendarEvent = async (eventId: string): Promise<boolean> => {
  if (!isCalendarIntegrationConfigured() || !isAuthorized) {
    return false;
  }

  try {
    const response = await window.gapi.client.calendar.events.delete({
      calendarId: 'primary',
      eventId: eventId
    });

    return response.status === 204;
  } catch (error) {
    console.error('Failed to delete calendar event:', error);
    return false;
  }
};

/**
 * Get calendar events for a date range
 */
export const getCalendarEvents = async (startDate: Date, endDate: Date): Promise<any[]> => {
  if (!isCalendarIntegrationConfigured() || !isAuthorized) {
    return [];
  }

  try {
    const response = await window.gapi.client.calendar.events.list({
      calendarId: 'primary',
      timeMin: startDate.toISOString(),
      timeMax: endDate.toISOString(),
      showDeleted: false,
      singleEvents: true,
      orderBy: 'startTime'
    });

    return response.result.items || [];
  } catch (error) {
    console.error('Failed to get calendar events:', error);
    return [];
  }
};

/**
 * Check calendar availability for a time slot
 */
export const checkCalendarAvailability = async (
  startDate: Date, 
  endDate: Date
): Promise<boolean> => {
  if (!isCalendarIntegrationConfigured() || !isAuthorized) {
    return true; // Assume available if calendar not configured
  }

  try {
    const response = await window.gapi.client.calendar.freebusy.query({
      resource: {
        timeMin: startDate.toISOString(),
        timeMax: endDate.toISOString(),
        items: [{ id: 'primary' }]
      }
    });

    const busyPeriods = response.result.calendars?.primary?.busy || [];
    return busyPeriods.length === 0;
  } catch (error) {
    console.error('Failed to check calendar availability:', error);
    return true; // Assume available on error
  }
};

// Add type definitions for Google API
declare global {
  interface Window {
    gapi: any;
  }
}
