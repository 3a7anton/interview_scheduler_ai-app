import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  User, 
  Mail, 
  Phone, 
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from 'date-fns';
import type { BookingFormData, Availability, User as UserType } from '../../types';
import toast from 'react-hot-toast';
import confetti from 'canvas-confetti';
import { getPublicBookingData } from '../../services/database';
import { createBooking, validateBookingData, isTimeSlotAvailable } from '../../services/bookingService';
import './PublicBookingPage.css';

const PublicBookingPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>(); // Used to identify HR user for booking
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [hrUser, setHrUser] = useState<UserType | null>(null);
  const [availabilities, setAvailabilities] = useState<Availability[]>([]);
  const [formData, setFormData] = useState<BookingFormData>({
    candidateName: '',
    candidateEmail: '',
    candidatePhone: '',
    notes: ''
  });
  const [step, setStep] = useState<'date' | 'time' | 'form' | 'confirmation'>('date');
  const [loading, setLoading] = useState(true);

  const weekDays = eachDayOfInterval({
    start: startOfWeek(selectedDate, { weekStartsOn: 1 }),
    end: endOfWeek(selectedDate, { weekStartsOn: 1 })
  });

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00'
  ];

  useEffect(() => {
    const loadBookingData = async () => {
      if (!slug) {
        setLoading(false);
        return;
      }

      try {
        // Try to load real data from database
        const bookingData = await getPublicBookingData(slug);
        
        if (bookingData) {
          setHrUser(bookingData.hrUser);
          setAvailabilities(bookingData.availabilities);
        } else {
          // Fallback to mock data for demo
          setHrUser({
            id: 'hr1',
            email: 'hr@company.com',
            name: 'Anton Smith',
            role: 'hr',
            timezone: 'America/New_York',
            createdAt: new Date(),
            updatedAt: new Date()
          });
          setAvailabilities([
            {
              id: 'av1',
              userId: 'hr1',
              date: addDays(new Date(), 1),
              startTime: '09:00',
              endTime: '17:00',
              isAvailable: true,
              createdAt: new Date(),
              updatedAt: new Date()
            },
            {
              id: 'av2',
              userId: 'hr1',
              date: addDays(new Date(), 2),
              startTime: '10:00',
              endTime: '16:00',
              isAvailable: true,
              createdAt: new Date(),
              updatedAt: new Date()
            },
            {
              id: 'av3',
              userId: 'hr1',
              date: addDays(new Date(), 3),
              startTime: '09:00',
              endTime: '17:00',
              isAvailable: true,
              createdAt: new Date(),
              updatedAt: new Date()
            }
          ]);
        }
      } catch (error) {
        console.error('Failed to load booking data:', error);
        toast.error('Failed to load booking information');
      } finally {
        setLoading(false);
      }
    };

    loadBookingData();
  }, [slug]);

  const getAvailableTimesForDate = (date: Date) => {
    const dayAvailability = availabilities.find(av => 
      isSameDay(new Date(av.date), date)
    );
    
    if (!dayAvailability) return [];
    
    const availableTimes = [];
    for (let i = 0; i < timeSlots.length; i++) {
      const time = timeSlots[i];
      if (time >= dayAvailability.startTime && time < dayAvailability.endTime) {
        availableTimes.push(time);
      }
    }
    
    return availableTimes;
  };

  const handleDateSelect = (date: Date) => {
    const availableTimes = getAvailableTimesForDate(date);
    if (availableTimes.length > 0) {
      setSelectedDate(date);
      setStep('time');
    } else {
      toast.error('No available slots for this date');
    }
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setStep('form');
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!hrUser) {
      toast.error('HR user information not available');
      return;
    }

    // Create the scheduled date from selected date and time
    const [hours, minutes] = selectedTime.split(':').map(Number);
    const scheduledDate = new Date(selectedDate);
    scheduledDate.setHours(hours, minutes, 0, 0);

    // Prepare booking data
    const bookingData = {
      availabilityId: availabilities.find(av => isSameDay(new Date(av.date), selectedDate))?.id || 'av1',
      interviewerId: hrUser.id,
      candidateName: formData.candidateName,
      candidateEmail: formData.candidateEmail,
      candidatePhone: formData.candidatePhone,
      scheduledDate,
      duration: 30,
      notes: formData.notes
    };

    // Validate the booking data
    const validationErrors = validateBookingData(bookingData);
    if (validationErrors.length > 0) {
      toast.error(validationErrors[0]);
      return;
    }

    setLoading(true);
    
    try {
      // Check if the time slot is still available
      const isAvailable = await isTimeSlotAvailable(
        hrUser.id,
        scheduledDate,
        30
      );

      if (!isAvailable) {
        toast.error('This time slot is no longer available. Please choose another time.');
        setStep('time');
        setLoading(false);
        return;
      }

      // Create the booking
      const bookingId = await createBooking(bookingData);
      
      if (bookingId) {
        setStep('confirmation');
        
        // Trigger confetti animation
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } else {
        toast.error('Failed to create booking. Please try again.');
      }
    } catch (error) {
      console.error('Booking submission error:', error);
      toast.error('An error occurred while creating your booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (loading && !hrUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!hrUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Booking Page Not Found</h1>
          <p className="text-gray-600">The booking page you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Schedule an Interview with {hrUser.name}
          </h1>
          <p className="text-gray-600">
            Choose a convenient time for your interview
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center">
            {['date', 'time', 'form', 'confirmation'].map((stepName, index) => (
              <React.Fragment key={stepName}>
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  step === stepName
                    ? 'bg-blue-600 text-white'
                    : index < ['date', 'time', 'form', 'confirmation'].indexOf(step)
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {index < ['date', 'time', 'form', 'confirmation'].indexOf(step) ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <span className="text-sm font-medium">{index + 1}</span>
                  )}
                </div>
                {index < 3 && (
                  <div className={`w-16 h-1 mx-2 ${
                    index < ['date', 'time', 'form', 'confirmation'].indexOf(step)
                      ? 'bg-green-500'
                      : 'bg-gray-200'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 'date' && (
            <motion.div
              key="date"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Select a Date
              </h2>
              
              <div className="grid grid-cols-7 gap-2 mb-6">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                  <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                    {day}
                  </div>
                ))}
                {weekDays.map(day => {
                  const availableTimes = getAvailableTimesForDate(day);
                  const isAvailable = availableTimes.length > 0;
                  const isToday = isSameDay(day, new Date());
                  
                  return (
                    <motion.button
                      key={day.toISOString()}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDateSelect(day)}
                      disabled={!isAvailable}
                      className={`p-4 rounded-lg text-center transition-all ${
                        isAvailable
                          ? 'bg-blue-50 hover:bg-blue-100 text-blue-900 cursor-pointer'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      } ${isToday ? 'ring-2 ring-blue-500' : ''}`}
                    >
                      <div className="text-lg font-bold">{format(day, 'dd')}</div>
                      {isAvailable && (
                        <div className="text-xs text-blue-600">
                          {availableTimes.length} slots
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
              
              <div className="flex justify-between">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedDate(addDays(selectedDate, -7))}
                  className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous Week
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedDate(addDays(selectedDate, 7))}
                  className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900"
                >
                  Next Week
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 'time' && (
            <motion.div
              key="time"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep('date')}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <ArrowLeft className="w-5 h-5" />
                </motion.button>
                <h2 className="text-2xl font-bold text-gray-900">
                  Select a Time for {format(selectedDate, 'EEEE, MMMM dd')}
                </h2>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                {getAvailableTimesForDate(selectedDate).map(time => (
                  <motion.button
                    key={time}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleTimeSelect(time)}
                    className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center"
                  >
                    <Clock className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                    <div className="font-semibold text-gray-900">{time}</div>
                    <div className="text-sm text-gray-500">30 min</div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 'form' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep('time')}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <ArrowLeft className="w-5 h-5" />
                </motion.button>
                <h2 className="text-2xl font-bold text-gray-900">
                  Complete Your Booking
                </h2>
              </div>
              
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <div>
                    <div className="font-medium text-blue-900">
                      {format(selectedDate, 'EEEE, MMMM dd, yyyy')}
                    </div>
                    <div className="text-sm text-blue-700">
                      {selectedTime} (30 minutes)
                    </div>
                  </div>
                </div>
              </div>
              
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      name="candidateName"
                      value={formData.candidateName}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      name="candidateEmail"
                      value={formData.candidateEmail}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your email address"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="tel"
                      name="candidatePhone"
                      value={formData.candidatePhone}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Any additional information you'd like to share..."
                  />
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      Confirm Booking
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          )}

          {step === 'confirmation' && (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-xl p-8 text-center"
            >
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Booking Confirmed!
              </h2>
              
              <p className="text-gray-600 mb-6">
                Your interview has been scheduled successfully. You'll receive a confirmation email shortly.
              </p>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
                <h3 className="font-semibold text-gray-900 mb-2">Booking Details</h3>
                <div className="space-y-1 text-sm text-gray-600">
                  <div><strong>Date:</strong> {format(selectedDate, 'EEEE, MMMM dd, yyyy')}</div>
                  <div><strong>Time:</strong> {selectedTime}</div>
                  <div><strong>Duration:</strong> 30 minutes</div>
                  <div><strong>Interviewer:</strong> {hrUser.name}</div>
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.location.reload()}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Book Another Interview
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default PublicBookingPage; 