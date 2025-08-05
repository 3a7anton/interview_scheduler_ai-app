import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight,
  Calendar as CalendarIcon,
  Clock,
  User,
  Plus,
  Filter,
  Eye
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { getUserBookings, isDatabaseAvailable } from '../../services/database';
import { toast } from 'react-hot-toast';
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  isToday
} from 'date-fns';
import './CalendarPage.css';

interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  time: string;
  duration: number;
  type: 'interview' | 'available' | 'blocked';
  status: 'confirmed' | 'pending' | 'cancelled';
  candidateName?: string;
}

const CalendarPage: React.FC = () => {
  const { currentUser } = useAuth();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');
  const [filterType, setFilterType] = useState<'all' | 'interview' | 'available'>('all');

  useEffect(() => {
    loadCalendarData();
  }, [currentUser, currentDate]);

  const loadCalendarData = async () => {
    if (!currentUser) return;

    try {
      setLoading(true);
      
      if (isDatabaseAvailable()) {
        const bookings = await getUserBookings(currentUser.id, currentUser.role as 'hr' | 'candidate');
        
        // Convert bookings to calendar events
        const calendarEvents: CalendarEvent[] = bookings.map(booking => ({
          id: booking.id,
          title: currentUser.role === 'hr' 
            ? `Interview with ${booking.candidateName}`
            : 'Interview Session',
          date: new Date(booking.scheduledDate),
          time: format(new Date(booking.scheduledDate), 'HH:mm'),
          duration: booking.duration,
          type: 'interview',
          status: booking.status as 'confirmed' | 'pending' | 'cancelled',
          candidateName: booking.candidateName
        }));
        
        setEvents(calendarEvents);
      } else {
        // Mock data for demo
        const mockEvents: CalendarEvent[] = [
          {
            id: '1',
            title: 'Interview with John Doe',
            date: new Date(),
            time: '10:00',
            duration: 60,
            type: 'interview',
            status: 'confirmed',
            candidateName: 'John Doe'
          },
          {
            id: '2',
            title: 'Interview with Jane Smith',
            date: new Date(Date.now() + 86400000), // Tomorrow
            time: '14:30',
            duration: 45,
            type: 'interview',
            status: 'pending',
            candidateName: 'Jane Smith'
          },
          {
            id: '3',
            title: 'Available Slot',
            date: new Date(Date.now() + 172800000), // Day after tomorrow
            time: '11:00',
            duration: 30,
            type: 'available',
            status: 'confirmed'
          }
        ];
        setEvents(mockEvents);
      }
    } catch (error) {
      console.error('Failed to load calendar data:', error);
      toast.error('Failed to load calendar data');
    } finally {
      setLoading(false);
    }
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => 
      direction === 'prev' ? subMonths(prev, 1) : addMonths(prev, 1)
    );
  };

  const getEventsForDate = (date: Date) => {
    return events.filter(event => 
      isSameDay(event.date, date) && 
      (filterType === 'all' || event.type === filterType)
    );
  };

  const getEventTypeColor = (type: string, status?: string) => {
    if (status === 'cancelled') return 'calendar-event--cancelled';
    
    switch (type) {
      case 'interview':
        return status === 'pending' ? 'calendar-event--pending' : 'calendar-event--interview';
      case 'available':
        return 'calendar-event--available';
      case 'blocked':
        return 'calendar-event--blocked';
      default:
        return 'calendar-event--default';
    }
  };

  const renderMonthView = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
    const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
    const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

    return (
      <div className="calendar-page__month-grid">
        {/* Week days header */}
        <div className="calendar-page__weekdays">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
            <div key={day} className="calendar-page__weekday">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="calendar-page__days-grid">
          {calendarDays.map(day => {
            const dayEvents = getEventsForDate(day);
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isSelected = selectedDate && isSameDay(day, selectedDate);
            const isCurrentDay = isToday(day);

            return (
              <motion.div
                key={day.toISOString()}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedDate(day)}
                className={`calendar-page__day ${
                  isCurrentMonth ? 'calendar-page__day--current-month' : 'calendar-page__day--other-month'
                } ${isSelected ? 'calendar-page__day--selected' : ''} ${
                  isCurrentDay ? 'calendar-page__day--today' : ''
                }`}
              >
                <div className="calendar-page__day-number">
                  {format(day, 'd')}
                </div>
                
                {dayEvents.length > 0 && (
                  <div className="calendar-page__day-events">
                    {dayEvents.slice(0, 3).map(event => (
                      <div
                        key={event.id}
                        className={`calendar-page__day-event ${getEventTypeColor(event.type, event.status)}`}
                      >
                        <span className="calendar-page__event-time">{event.time}</span>
                        <span className="calendar-page__event-title">
                          {event.title.length > 15 
                            ? `${event.title.substring(0, 15)}...` 
                            : event.title
                          }
                        </span>
                      </div>
                    ))}
                    {dayEvents.length > 3 && (
                      <div className="calendar-page__more-events">
                        +{dayEvents.length - 3} more
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="calendar-page__loading">
        <div className="calendar-page__loading-spinner" />
      </div>
    );
  }

  return (
    <div className="calendar-page">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="calendar-page__header"
      >
        <div className="calendar-page__header-content">
          <div className="calendar-page__title-section">
            <h1 className="calendar-page__title">Calendar</h1>
            <p className="calendar-page__subtitle">
              Manage your interview schedule and availability
            </p>
          </div>
          
          <div className="calendar-page__header-controls">
            <div className="calendar-page__view-modes">
              {['month', 'week', 'day'].map(mode => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode as any)}
                  className={`calendar-page__view-btn ${
                    viewMode === mode ? 'calendar-page__view-btn--active' : ''
                  }`}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              ))}
            </div>
            
            <button className="calendar-page__add-btn">
              <Plus className="w-4 h-4" />
              Add Event
            </button>
          </div>
        </div>
      </motion.div>

      {/* Navigation and Filters */}
      <div className="calendar-page__nav-section">
        <div className="calendar-page__month-nav">
          <button
            onClick={() => navigateMonth('prev')}
            className="calendar-page__nav-btn"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <h2 className="calendar-page__month-title">
            {format(currentDate, 'MMMM yyyy')}
          </h2>
          
          <button
            onClick={() => navigateMonth('next')}
            className="calendar-page__nav-btn"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="calendar-page__filters">
          <div className="calendar-page__filter-group">
            <Filter className="w-4 h-4" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="calendar-page__filter-select"
            >
              <option value="all">All Events</option>
              <option value="interview">Interviews</option>
              <option value="available">Available Slots</option>
            </select>
          </div>
        </div>
      </div>

      {/* Calendar Content */}
      <div className="calendar-page__content">
        <div className="calendar-page__main">
          {viewMode === 'month' && renderMonthView()}
          {/* Week and Day views would be implemented similarly */}
        </div>

        {/* Event Details Sidebar */}
        {selectedDate && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="calendar-page__sidebar"
          >
            <div className="calendar-page__sidebar-header">
              <h3 className="calendar-page__sidebar-title">
                {format(selectedDate, 'EEEE, MMMM d')}
              </h3>
              <div className="calendar-page__sidebar-date">
                {isToday(selectedDate) && (
                  <span className="calendar-page__today-badge">Today</span>
                )}
              </div>
            </div>

            <div className="calendar-page__sidebar-content">
              {getEventsForDate(selectedDate).length === 0 ? (
                <div className="calendar-page__no-events">
                  <CalendarIcon className="w-8 h-8 text-gray-400" />
                  <p>No events scheduled</p>
                </div>
              ) : (
                <div className="calendar-page__events-list">
                  {getEventsForDate(selectedDate).map(event => (
                    <div
                      key={event.id}
                      className={`calendar-page__event-card ${getEventTypeColor(event.type, event.status)}`}
                    >
                      <div className="calendar-page__event-card-header">
                        <div className="calendar-page__event-card-time">
                          <Clock className="w-4 h-4" />
                          {event.time} ({event.duration}min)
                        </div>
                        <div className={`calendar-page__event-status calendar-page__event-status--${event.status}`}>
                          {event.status}
                        </div>
                      </div>
                      
                      <h4 className="calendar-page__event-card-title">
                        {event.title}
                      </h4>
                      
                      {event.candidateName && (
                        <div className="calendar-page__event-card-candidate">
                          <User className="w-4 h-4" />
                          {event.candidateName}
                        </div>
                      )}
                      
                      <div className="calendar-page__event-card-actions">
                        <button className="calendar-page__event-action-btn">
                          <Eye className="w-4 h-4" />
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Legend */}
      <div className="calendar-page__legend">
        <h4 className="calendar-page__legend-title">Legend</h4>
        <div className="calendar-page__legend-items">
          <div className="calendar-page__legend-item">
            <div className="calendar-page__legend-color calendar-event--interview"></div>
            <span>Confirmed Interviews</span>
          </div>
          <div className="calendar-page__legend-item">
            <div className="calendar-page__legend-color calendar-event--pending"></div>
            <span>Pending Interviews</span>
          </div>
          <div className="calendar-page__legend-item">
            <div className="calendar-page__legend-color calendar-event--available"></div>
            <span>Available Slots</span>
          </div>
          <div className="calendar-page__legend-item">
            <div className="calendar-page__legend-color calendar-event--cancelled"></div>
            <span>Cancelled</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
