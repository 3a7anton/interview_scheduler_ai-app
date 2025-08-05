import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Settings, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import type { Availability, AvailabilitySettings } from '../../types';
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';
import { 
  getUserAvailabilities,
  createAvailability,
  deleteAvailability,
  getUserAvailabilitySettings,
  createOrUpdateAvailabilitySettings,
  isDatabaseAvailable
} from '../../services/database';
import toast from 'react-hot-toast';
import './AvailabilityPage.css';

const AvailabilityPage: React.FC = () => {
  const { currentUser } = useAuth();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [availabilities, setAvailabilities] = useState<Availability[]>([]);
  const [settings, setSettings] = useState<AvailabilitySettings>({
    id: '1',
    userId: currentUser?.id || '',
    interviewDuration: 30,
    maxInterviewsPerDay: 8,
    bufferBefore: 15,
    bufferAfter: 15,
    workingHours: {
      start: '09:00',
      end: '17:00'
    },
    workingDays: [1, 2, 3, 4, 5], // Monday to Friday
    timezone: currentUser?.timezone || 'UTC',
    createdAt: new Date(),
    updatedAt: new Date()
  });
  const [showSettings, setShowSettings] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load user's availability data
  useEffect(() => {
    const loadData = async () => {
      if (!currentUser) return;

      try {
        if (isDatabaseAvailable()) {
          // Load availabilities and settings from database
          const [userAvailabilities, userSettings] = await Promise.all([
            getUserAvailabilities(currentUser.id),
            getUserAvailabilitySettings(currentUser.id)
          ]);

          setAvailabilities(userAvailabilities);
          
          if (userSettings) {
            setSettings(userSettings);
          }
        } else {
          console.log('Database not available - using default settings');
        }
      } catch (error) {
        console.error('Failed to load availability data:', error);
        toast.error('Failed to load availability data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [currentUser]);

  const weekDays = eachDayOfInterval({
    start: startOfWeek(selectedDate, { weekStartsOn: 1 }),
    end: endOfWeek(selectedDate, { weekStartsOn: 1 })
  });

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00'
  ];

  const getAvailabilityForDate = (date: Date) => {
    return availabilities.filter(av => 
      format(new Date(av.date), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
    );
  };

  const isWorkingDay = (date: Date) => {
    const dayOfWeek = date.getDay();
    return settings.workingDays.includes(dayOfWeek === 0 ? 7 : dayOfWeek);
  };

  const isTimeInWorkingHours = (time: string) => {
    return time >= settings.workingHours.start && time <= settings.workingHours.end;
  };

  const addAvailability = async (date: Date, startTime: string, endTime: string) => {
    if (!currentUser) return;

    const availabilityData = {
      userId: currentUser.id,
      date,
      startTime,
      endTime,
      isAvailable: true,
      maxInterviews: settings.maxInterviewsPerDay,
      bufferBefore: settings.bufferBefore,
      bufferAfter: settings.bufferAfter,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    try {
      if (isDatabaseAvailable()) {
        const id = await createAvailability(availabilityData);
        const newAvailability: Availability = { ...availabilityData, id };
        setAvailabilities(prev => [...prev, newAvailability]);
        toast.success('Availability slot added successfully');
      } else {
        // Demo mode - just add to local state
        const newAvailability: Availability = {
          ...availabilityData,
          id: Date.now().toString()
        };
        setAvailabilities(prev => [...prev, newAvailability]);
        toast.success('Availability slot added (demo mode)');
      }
    } catch (error) {
      console.error('Failed to add availability:', error);
      toast.error('Failed to add availability slot');
    }
  };

  const removeAvailability = async (id: string) => {
    try {
      if (isDatabaseAvailable()) {
        await deleteAvailability(id);
        toast.success('Availability slot removed successfully');
      } else {
        toast.success('Availability slot removed (demo mode)');
      }
      setAvailabilities(prev => prev.filter(av => av.id !== id));
    } catch (error) {
      console.error('Failed to remove availability:', error);
      toast.error('Failed to remove availability slot');
    }
  };

  const saveSettings = async () => {
    if (!currentUser) return;

    try {
      if (isDatabaseAvailable()) {
        await createOrUpdateAvailabilitySettings(currentUser.id, {
          interviewDuration: settings.interviewDuration,
          maxInterviewsPerDay: settings.maxInterviewsPerDay,
          bufferBefore: settings.bufferBefore,
          bufferAfter: settings.bufferAfter,
          workingHours: settings.workingHours,
          workingDays: settings.workingDays,
          timezone: settings.timezone,
          createdAt: new Date(),
          updatedAt: new Date()
        });
        toast.success('Settings saved successfully');
      } else {
        toast.success('Settings saved (demo mode)');
      }
      setShowSettings(false);
    } catch (error) {
      console.error('Failed to save settings:', error);
      toast.error('Failed to save settings');
    }
  };

  if (loading) {
    return (
      <div className="availability-page__loading">
        <div className="availability-page__loading-spinner" />
      </div>
    );
  }

  return (
    <div className="availability-page">
      {/* Header */}
      <div className="availability-page__header">
        <div className="availability-page__header-content">
          <h1 className="availability-page__title">Availability Management</h1>
          <p className="availability-page__subtitle">Set your available time slots for interviews</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowSettings(true)}
          className="availability-page__settings-btn"
        >
          <Settings className="w-4 h-4" />
          Settings
        </motion.button>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowSettings(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-xl p-6 w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Availability Settings</h2>
              <button
                onClick={() => setShowSettings(false)}
                className="p-1 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Interview Duration (minutes)
                </label>
                <select
                  value={settings.interviewDuration}
                  onChange={(e) => setSettings(prev => ({ 
                    ...prev, 
                    interviewDuration: parseInt(e.target.value) 
                  }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value={15}>15 minutes</option>
                  <option value={30}>30 minutes</option>
                  <option value={60}>60 minutes</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Interviews Per Day
                </label>
                <input
                  type="number"
                  value={settings.maxInterviewsPerDay}
                  onChange={(e) => setSettings(prev => ({ 
                    ...prev, 
                    maxInterviewsPerDay: parseInt(e.target.value) 
                  }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  min="1"
                  max="20"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Buffer Before (min)
                  </label>
                  <input
                    type="number"
                    value={settings.bufferBefore}
                    onChange={(e) => setSettings(prev => ({ 
                      ...prev, 
                      bufferBefore: parseInt(e.target.value) 
                    }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    min="0"
                    max="60"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Buffer After (min)
                  </label>
                  <input
                    type="number"
                    value={settings.bufferAfter}
                    onChange={(e) => setSettings(prev => ({ 
                      ...prev, 
                      bufferAfter: parseInt(e.target.value) 
                    }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    min="0"
                    max="60"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Time
                  </label>
                  <input
                    type="time"
                    value={settings.workingHours.start}
                    onChange={(e) => setSettings(prev => ({ 
                      ...prev, 
                      workingHours: { ...prev.workingHours, start: e.target.value }
                    }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Time
                  </label>
                  <input
                    type="time"
                    value={settings.workingHours.end}
                    onChange={(e) => setSettings(prev => ({ 
                      ...prev, 
                      workingHours: { ...prev.workingHours, end: e.target.value }
                    }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Working Days
                </label>
                <div className="grid grid-cols-7 gap-2">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
                    const dayNumber = index === 6 ? 7 : index + 1;
                    const isSelected = settings.workingDays.includes(dayNumber);
                    return (
                      <button
                        key={day}
                        onClick={() => {
                          const newDays = isSelected
                            ? settings.workingDays.filter(d => d !== dayNumber)
                            : [...settings.workingDays, dayNumber].sort();
                          setSettings(prev => ({ ...prev, workingDays: newDays }));
                        }}
                        className={`p-2 rounded-lg text-sm font-medium transition-colors ${
                          isSelected
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowSettings(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={saveSettings}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Save Settings
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Week Navigation */}
      <div className="availability-page__week-nav">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setSelectedDate(addDays(selectedDate, -7))}
          className="availability-page__nav-btn availability-page__nav-btn--prev"
        >
          Previous Week
        </motion.button>
        
        <h2 className="availability-page__week-title">
          {format(startOfWeek(selectedDate, { weekStartsOn: 1 }), 'MMM dd')} - {format(endOfWeek(selectedDate, { weekStartsOn: 1 }), 'MMM dd, yyyy')}
        </h2>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setSelectedDate(addDays(selectedDate, 7))}
          className="availability-page__nav-btn availability-page__nav-btn--next"
        >
          Next Week
        </motion.button>
      </div>

      {/* Weekly Calendar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="grid grid-cols-8 border-b border-gray-200">
          <div className="p-4 bg-gray-50"></div>
          {weekDays.map((day) => (
            <div key={day.toISOString()} className="p-4 bg-gray-50 text-center">
              <div className="text-sm font-medium text-gray-900">
                {format(day, 'EEE')}
              </div>
              <div className="text-lg font-bold text-gray-700">
                {format(day, 'dd')}
              </div>
            </div>
          ))}
        </div>

        <div className="divide-y divide-gray-200">
          {timeSlots.map((time) => (
            <div key={time} className="grid grid-cols-8">
              <div className="p-4 bg-gray-50 text-sm font-medium text-gray-700 border-r border-gray-200">
                {time}
              </div>
              {weekDays.map((day) => {
                const dayAvailabilities = getAvailabilityForDate(day);
                const isAvailable = dayAvailabilities.some(av => 
                  av.startTime <= time && av.endTime > time
                );
                const isWorking = isWorkingDay(day) && isTimeInWorkingHours(time);
                
                return (
                  <div
                    key={`${day.toISOString()}-${time}`}
                    className={`p-4 border-r border-gray-200 min-h-[60px] ${
                      isAvailable
                        ? 'bg-green-50 border-green-200'
                        : isWorking
                        ? 'bg-gray-50 hover:bg-blue-50 cursor-pointer'
                        : 'bg-gray-100'
                    }`}
                    onClick={() => {
                      if (isWorking && !isAvailable) {
                        addAvailability(day, time, timeSlots[timeSlots.indexOf(time) + 1] || '17:30');
                      }
                    }}
                  >
                    {isAvailable && (
                      <div className="flex items-center justify-between">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const av = dayAvailabilities.find(a => 
                              a.startTime <= time && a.endTime > time
                            );
                            if (av) removeAvailability(av.id);
                          }}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Legend</h3>
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-50 border border-green-200 rounded"></div>
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-50 border border-gray-200 rounded"></div>
            <span>Working Hours</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-100 border border-gray-200 rounded"></div>
            <span>Non-working</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvailabilityPage; 