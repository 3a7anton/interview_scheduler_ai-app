import React, { useState, useEffect } from 'react';
import './SettingsPage.css';

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar: string;
  role: string;
}

interface BusinessSettings {
  businessName: string;
  businessType: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  description: string;
  timezone: string;
  currency: string;
  language: string;
}

interface NotificationSettings {
  emailNotifications: boolean;
  smsNotifications: boolean;
  bookingConfirmations: boolean;
  bookingReminders: boolean;
  cancellationNotices: boolean;
  reminderTiming: number; // hours before appointment
  marketingEmails: boolean;
}

interface SecuritySettings {
  twoFactorAuth: boolean;
  sessionTimeout: number; // minutes
  passwordRequirements: {
    minLength: number;
    requireUppercase: boolean;
    requireNumbers: boolean;
    requireSpecialChars: boolean;
  };
}

interface SystemSettings {
  bookingWindowDays: number;
  maxBookingsPerDay: number;
  allowWalkIns: boolean;
  autoConfirmBookings: boolean;
  bufferTimeBetweenBookings: number; // minutes
  defaultServiceDuration: number; // minutes
}

const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    avatar: '',
    role: ''
  });
  const [businessSettings, setBusinessSettings] = useState<BusinessSettings>({
    businessName: '',
    businessType: '',
    address: '',
    phone: '',
    email: '',
    website: '',
    description: '',
    timezone: '',
    currency: '',
    language: ''
  });
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    emailNotifications: true,
    smsNotifications: false,
    bookingConfirmations: true,
    bookingReminders: true,
    cancellationNotices: true,
    reminderTiming: 24,
    marketingEmails: false
  });
  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>({
    twoFactorAuth: false,
    sessionTimeout: 60,
    passwordRequirements: {
      minLength: 8,
      requireUppercase: true,
      requireNumbers: true,
      requireSpecialChars: false
    }
  });
  const [systemSettings, setSystemSettings] = useState<SystemSettings>({
    bookingWindowDays: 30,
    maxBookingsPerDay: 20,
    allowWalkIns: true,
    autoConfirmBookings: false,
    bufferTimeBetweenBookings: 15,
    defaultServiceDuration: 60
  });

  // Mock data loading
  useEffect(() => {
    setTimeout(() => {
      setUserProfile({
        firstName: 'Sarah',
        lastName: 'Johnson',
        email: 'sarah.johnson@example.com',
        phone: '+1 (555) 123-4567',
        avatar: '',
        role: 'Administrator'
      });
      setBusinessSettings({
        businessName: 'Bella Beauty Salon',
        businessType: 'Beauty & Wellness',
        address: '123 Main Street, City, State 12345',
        phone: '+1 (555) 987-6543',
        email: 'info@bellasalon.com',
        website: 'https://bellasalon.com',
        description: 'A full-service beauty salon offering haircuts, styling, coloring, and wellness treatments.',
        timezone: 'America/New_York',
        currency: 'USD',
        language: 'en'
      });
      setLoading(false);
    }, 1000);
  }, []);

  const handleSave = async () => {
    setSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSaving(false);
    
    // Show success message (in a real app, you'd handle this with a toast notification)
    alert('Settings saved successfully!');
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'business', label: 'Business', icon: '🏢' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' },
    { id: 'security', label: 'Security', icon: '🔒' },
    { id: 'system', label: 'System', icon: '⚙️' }
  ];

  if (loading) {
    return (
      <div className="settings-page">
        <div className="settings-page__loading">
          <div className="settings-page__loading-spinner"></div>
          <p>Loading settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="settings-page">
      <div className="settings-page__header">
        <div className="settings-page__header-content">
          <div className="settings-page__title-section">
            <h1 className="settings-page__title">Settings</h1>
            <p className="settings-page__subtitle">
              Manage your account, business, and system preferences
            </p>
          </div>
          <div className="settings-page__header-actions">
            <button 
              className="settings-page__save-btn"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? (
                <>
                  <div className="settings-page__save-spinner"></div>
                  Saving...
                </>
              ) : (
                <>
                  💾 Save Changes
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="settings-page__content">
        <div className="settings-page__sidebar">
          <nav className="settings-page__nav">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`settings-page__nav-item ${
                  activeTab === tab.id ? 'settings-page__nav-item--active' : ''
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="settings-page__nav-icon">{tab.icon}</span>
                <span className="settings-page__nav-label">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="settings-page__main">
          {activeTab === 'profile' && (
            <div className="settings-page__section">
              <div className="settings-page__section-header">
                <h2 className="settings-page__section-title">Profile Settings</h2>
                <p className="settings-page__section-subtitle">
                  Update your personal information and account details
                </p>
              </div>

              <div className="settings-page__form">
                <div className="settings-page__form-group settings-page__form-group--avatar">
                  <label className="settings-page__form-label">Profile Picture</label>
                  <div className="settings-page__avatar-section">
                    <div className="settings-page__avatar">
                      {userProfile.avatar ? (
                        <img src={userProfile.avatar} alt="Profile" />
                      ) : (
                        <div className="settings-page__avatar-placeholder">
                          {userProfile.firstName.charAt(0)}{userProfile.lastName.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div className="settings-page__avatar-actions">
                      <button className="settings-page__avatar-btn settings-page__avatar-btn--upload">
                        📷 Upload Photo
                      </button>
                      <button className="settings-page__avatar-btn settings-page__avatar-btn--remove">
                        🗑️ Remove
                      </button>
                    </div>
                  </div>
                </div>

                <div className="settings-page__form-row">
                  <div className="settings-page__form-group">
                    <label className="settings-page__form-label">First Name</label>
                    <input
                      type="text"
                      value={userProfile.firstName}
                      onChange={(e) => setUserProfile({...userProfile, firstName: e.target.value})}
                      className="settings-page__form-input"
                    />
                  </div>
                  <div className="settings-page__form-group">
                    <label className="settings-page__form-label">Last Name</label>
                    <input
                      type="text"
                      value={userProfile.lastName}
                      onChange={(e) => setUserProfile({...userProfile, lastName: e.target.value})}
                      className="settings-page__form-input"
                    />
                  </div>
                </div>

                <div className="settings-page__form-row">
                  <div className="settings-page__form-group">
                    <label className="settings-page__form-label">Email Address</label>
                    <input
                      type="email"
                      value={userProfile.email}
                      onChange={(e) => setUserProfile({...userProfile, email: e.target.value})}
                      className="settings-page__form-input"
                    />
                  </div>
                  <div className="settings-page__form-group">
                    <label className="settings-page__form-label">Phone Number</label>
                    <input
                      type="tel"
                      value={userProfile.phone}
                      onChange={(e) => setUserProfile({...userProfile, phone: e.target.value})}
                      className="settings-page__form-input"
                    />
                  </div>
                </div>

                <div className="settings-page__form-group">
                  <label className="settings-page__form-label">Role</label>
                  <select
                    value={userProfile.role}
                    onChange={(e) => setUserProfile({...userProfile, role: e.target.value})}
                    className="settings-page__form-select"
                  >
                    <option value="Administrator">Administrator</option>
                    <option value="Manager">Manager</option>
                    <option value="Staff">Staff</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'business' && (
            <div className="settings-page__section">
              <div className="settings-page__section-header">
                <h2 className="settings-page__section-title">Business Settings</h2>
                <p className="settings-page__section-subtitle">
                  Configure your business information and preferences
                </p>
              </div>

              <div className="settings-page__form">
                <div className="settings-page__form-group">
                  <label className="settings-page__form-label">Business Name</label>
                  <input
                    type="text"
                    value={businessSettings.businessName}
                    onChange={(e) => setBusinessSettings({...businessSettings, businessName: e.target.value})}
                    className="settings-page__form-input"
                  />
                </div>

                <div className="settings-page__form-row">
                  <div className="settings-page__form-group">
                    <label className="settings-page__form-label">Business Type</label>
                    <select
                      value={businessSettings.businessType}
                      onChange={(e) => setBusinessSettings({...businessSettings, businessType: e.target.value})}
                      className="settings-page__form-select"
                    >
                      <option value="Beauty & Wellness">Beauty & Wellness</option>
                      <option value="Healthcare">Healthcare</option>
                      <option value="Fitness">Fitness</option>
                      <option value="Education">Education</option>
                      <option value="Professional Services">Professional Services</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="settings-page__form-group">
                    <label className="settings-page__form-label">Website</label>
                    <input
                      type="url"
                      value={businessSettings.website}
                      onChange={(e) => setBusinessSettings({...businessSettings, website: e.target.value})}
                      className="settings-page__form-input"
                      placeholder="https://example.com"
                    />
                  </div>
                </div>

                <div className="settings-page__form-group">
                  <label className="settings-page__form-label">Business Address</label>
                  <textarea
                    value={businessSettings.address}
                    onChange={(e) => setBusinessSettings({...businessSettings, address: e.target.value})}
                    className="settings-page__form-textarea"
                    rows={3}
                  />
                </div>

                <div className="settings-page__form-row">
                  <div className="settings-page__form-group">
                    <label className="settings-page__form-label">Business Phone</label>
                    <input
                      type="tel"
                      value={businessSettings.phone}
                      onChange={(e) => setBusinessSettings({...businessSettings, phone: e.target.value})}
                      className="settings-page__form-input"
                    />
                  </div>
                  <div className="settings-page__form-group">
                    <label className="settings-page__form-label">Business Email</label>
                    <input
                      type="email"
                      value={businessSettings.email}
                      onChange={(e) => setBusinessSettings({...businessSettings, email: e.target.value})}
                      className="settings-page__form-input"
                    />
                  </div>
                </div>

                <div className="settings-page__form-group">
                  <label className="settings-page__form-label">Description</label>
                  <textarea
                    value={businessSettings.description}
                    onChange={(e) => setBusinessSettings({...businessSettings, description: e.target.value})}
                    className="settings-page__form-textarea"
                    rows={4}
                    placeholder="Describe your business..."
                  />
                </div>

                <div className="settings-page__form-row">
                  <div className="settings-page__form-group">
                    <label className="settings-page__form-label">Timezone</label>
                    <select
                      value={businessSettings.timezone}
                      onChange={(e) => setBusinessSettings({...businessSettings, timezone: e.target.value})}
                      className="settings-page__form-select"
                    >
                      <option value="America/New_York">Eastern Time (ET)</option>
                      <option value="America/Chicago">Central Time (CT)</option>
                      <option value="America/Denver">Mountain Time (MT)</option>
                      <option value="America/Los_Angeles">Pacific Time (PT)</option>
                      <option value="Europe/London">London (GMT)</option>
                      <option value="Europe/Paris">Central European Time</option>
                    </select>
                  </div>
                  <div className="settings-page__form-group">
                    <label className="settings-page__form-label">Currency</label>
                    <select
                      value={businessSettings.currency}
                      onChange={(e) => setBusinessSettings({...businessSettings, currency: e.target.value})}
                      className="settings-page__form-select"
                    >
                      <option value="USD">USD - US Dollar</option>
                      <option value="EUR">EUR - Euro</option>
                      <option value="GBP">GBP - British Pound</option>
                      <option value="CAD">CAD - Canadian Dollar</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="settings-page__section">
              <div className="settings-page__section-header">
                <h2 className="settings-page__section-title">Notification Settings</h2>
                <p className="settings-page__section-subtitle">
                  Configure how and when you receive notifications
                </p>
              </div>

              <div className="settings-page__form">
                <div className="settings-page__toggle-group">
                  <h3 className="settings-page__toggle-group-title">Communication Channels</h3>
                  
                  <div className="settings-page__toggle-item">
                    <div className="settings-page__toggle-content">
                      <label className="settings-page__toggle-label">Email Notifications</label>
                      <p className="settings-page__toggle-description">Receive notifications via email</p>
                    </div>
                    <label className="settings-page__toggle">
                      <input
                        type="checkbox"
                        checked={notificationSettings.emailNotifications}
                        onChange={(e) => setNotificationSettings({...notificationSettings, emailNotifications: e.target.checked})}
                      />
                      <span className="settings-page__toggle-slider"></span>
                    </label>
                  </div>

                  <div className="settings-page__toggle-item">
                    <div className="settings-page__toggle-content">
                      <label className="settings-page__toggle-label">SMS Notifications</label>
                      <p className="settings-page__toggle-description">Receive notifications via text message</p>
                    </div>
                    <label className="settings-page__toggle">
                      <input
                        type="checkbox"
                        checked={notificationSettings.smsNotifications}
                        onChange={(e) => setNotificationSettings({...notificationSettings, smsNotifications: e.target.checked})}
                      />
                      <span className="settings-page__toggle-slider"></span>
                    </label>
                  </div>
                </div>

                <div className="settings-page__toggle-group">
                  <h3 className="settings-page__toggle-group-title">Booking Notifications</h3>
                  
                  <div className="settings-page__toggle-item">
                    <div className="settings-page__toggle-content">
                      <label className="settings-page__toggle-label">Booking Confirmations</label>
                      <p className="settings-page__toggle-description">Get notified when bookings are confirmed</p>
                    </div>
                    <label className="settings-page__toggle">
                      <input
                        type="checkbox"
                        checked={notificationSettings.bookingConfirmations}
                        onChange={(e) => setNotificationSettings({...notificationSettings, bookingConfirmations: e.target.checked})}
                      />
                      <span className="settings-page__toggle-slider"></span>
                    </label>
                  </div>

                  <div className="settings-page__toggle-item">
                    <div className="settings-page__toggle-content">
                      <label className="settings-page__toggle-label">Booking Reminders</label>
                      <p className="settings-page__toggle-description">Send reminders before appointments</p>
                    </div>
                    <label className="settings-page__toggle">
                      <input
                        type="checkbox"
                        checked={notificationSettings.bookingReminders}
                        onChange={(e) => setNotificationSettings({...notificationSettings, bookingReminders: e.target.checked})}
                      />
                      <span className="settings-page__toggle-slider"></span>
                    </label>
                  </div>

                  <div className="settings-page__toggle-item">
                    <div className="settings-page__toggle-content">
                      <label className="settings-page__toggle-label">Cancellation Notices</label>
                      <p className="settings-page__toggle-description">Get notified when bookings are cancelled</p>
                    </div>
                    <label className="settings-page__toggle">
                      <input
                        type="checkbox"
                        checked={notificationSettings.cancellationNotices}
                        onChange={(e) => setNotificationSettings({...notificationSettings, cancellationNotices: e.target.checked})}
                      />
                      <span className="settings-page__toggle-slider"></span>
                    </label>
                  </div>
                </div>

                <div className="settings-page__form-group">
                  <label className="settings-page__form-label">Reminder Timing</label>
                  <select
                    value={notificationSettings.reminderTiming}
                    onChange={(e) => setNotificationSettings({...notificationSettings, reminderTiming: parseInt(e.target.value)})}
                    className="settings-page__form-select"
                  >
                    <option value={1}>1 hour before</option>
                    <option value={2}>2 hours before</option>
                    <option value={4}>4 hours before</option>
                    <option value={24}>24 hours before</option>
                    <option value={48}>48 hours before</option>
                  </select>
                </div>

                <div className="settings-page__toggle-group">
                  <h3 className="settings-page__toggle-group-title">Marketing</h3>
                  
                  <div className="settings-page__toggle-item">
                    <div className="settings-page__toggle-content">
                      <label className="settings-page__toggle-label">Marketing Emails</label>
                      <p className="settings-page__toggle-description">Receive promotional offers and updates</p>
                    </div>
                    <label className="settings-page__toggle">
                      <input
                        type="checkbox"
                        checked={notificationSettings.marketingEmails}
                        onChange={(e) => setNotificationSettings({...notificationSettings, marketingEmails: e.target.checked})}
                      />
                      <span className="settings-page__toggle-slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="settings-page__section">
              <div className="settings-page__section-header">
                <h2 className="settings-page__section-title">Security Settings</h2>
                <p className="settings-page__section-subtitle">
                  Manage your account security and access controls
                </p>
              </div>

              <div className="settings-page__form">
                <div className="settings-page__toggle-group">
                  <h3 className="settings-page__toggle-group-title">Authentication</h3>
                  
                  <div className="settings-page__toggle-item">
                    <div className="settings-page__toggle-content">
                      <label className="settings-page__toggle-label">Two-Factor Authentication</label>
                      <p className="settings-page__toggle-description">Add an extra layer of security to your account</p>
                    </div>
                    <label className="settings-page__toggle">
                      <input
                        type="checkbox"
                        checked={securitySettings.twoFactorAuth}
                        onChange={(e) => setSecuritySettings({...securitySettings, twoFactorAuth: e.target.checked})}
                      />
                      <span className="settings-page__toggle-slider"></span>
                    </label>
                  </div>
                </div>

                <div className="settings-page__form-group">
                  <label className="settings-page__form-label">Session Timeout</label>
                  <select
                    value={securitySettings.sessionTimeout}
                    onChange={(e) => setSecuritySettings({...securitySettings, sessionTimeout: parseInt(e.target.value)})}
                    className="settings-page__form-select"
                  >
                    <option value={15}>15 minutes</option>
                    <option value={30}>30 minutes</option>
                    <option value={60}>1 hour</option>
                    <option value={120}>2 hours</option>
                    <option value={480}>8 hours</option>
                  </select>
                </div>

                <div className="settings-page__security-section">
                  <h3 className="settings-page__security-title">Password Requirements</h3>
                  
                  <div className="settings-page__form-group">
                    <label className="settings-page__form-label">Minimum Length</label>
                    <select
                      value={securitySettings.passwordRequirements.minLength}
                      onChange={(e) => setSecuritySettings({
                        ...securitySettings,
                        passwordRequirements: {
                          ...securitySettings.passwordRequirements,
                          minLength: parseInt(e.target.value)
                        }
                      })}
                      className="settings-page__form-select"
                    >
                      <option value={6}>6 characters</option>
                      <option value={8}>8 characters</option>
                      <option value={10}>10 characters</option>
                      <option value={12}>12 characters</option>
                    </select>
                  </div>

                  <div className="settings-page__toggle-item">
                    <div className="settings-page__toggle-content">
                      <label className="settings-page__toggle-label">Require Uppercase Letters</label>
                      <p className="settings-page__toggle-description">Passwords must contain at least one uppercase letter</p>
                    </div>
                    <label className="settings-page__toggle">
                      <input
                        type="checkbox"
                        checked={securitySettings.passwordRequirements.requireUppercase}
                        onChange={(e) => setSecuritySettings({
                          ...securitySettings,
                          passwordRequirements: {
                            ...securitySettings.passwordRequirements,
                            requireUppercase: e.target.checked
                          }
                        })}
                      />
                      <span className="settings-page__toggle-slider"></span>
                    </label>
                  </div>

                  <div className="settings-page__toggle-item">
                    <div className="settings-page__toggle-content">
                      <label className="settings-page__toggle-label">Require Numbers</label>
                      <p className="settings-page__toggle-description">Passwords must contain at least one number</p>
                    </div>
                    <label className="settings-page__toggle">
                      <input
                        type="checkbox"
                        checked={securitySettings.passwordRequirements.requireNumbers}
                        onChange={(e) => setSecuritySettings({
                          ...securitySettings,
                          passwordRequirements: {
                            ...securitySettings.passwordRequirements,
                            requireNumbers: e.target.checked
                          }
                        })}
                      />
                      <span className="settings-page__toggle-slider"></span>
                    </label>
                  </div>

                  <div className="settings-page__toggle-item">
                    <div className="settings-page__toggle-content">
                      <label className="settings-page__toggle-label">Require Special Characters</label>
                      <p className="settings-page__toggle-description">Passwords must contain special characters (!@#$%^&*)</p>
                    </div>
                    <label className="settings-page__toggle">
                      <input
                        type="checkbox"
                        checked={securitySettings.passwordRequirements.requireSpecialChars}
                        onChange={(e) => setSecuritySettings({
                          ...securitySettings,
                          passwordRequirements: {
                            ...securitySettings.passwordRequirements,
                            requireSpecialChars: e.target.checked
                          }
                        })}
                      />
                      <span className="settings-page__toggle-slider"></span>
                    </label>
                  </div>
                </div>

                <div className="settings-page__danger-zone">
                  <h3 className="settings-page__danger-title">Danger Zone</h3>
                  <div className="settings-page__danger-actions">
                    <button className="settings-page__danger-btn">
                      🔐 Change Password
                    </button>
                    <button className="settings-page__danger-btn settings-page__danger-btn--delete">
                      🗑️ Delete Account
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'system' && (
            <div className="settings-page__section">
              <div className="settings-page__section-header">
                <h2 className="settings-page__section-title">System Settings</h2>
                <p className="settings-page__section-subtitle">
                  Configure system-wide booking and operational settings
                </p>
              </div>

              <div className="settings-page__form">
                <div className="settings-page__form-row">
                  <div className="settings-page__form-group">
                    <label className="settings-page__form-label">Booking Window (Days)</label>
                    <input
                      type="number"
                      value={systemSettings.bookingWindowDays}
                      onChange={(e) => setSystemSettings({...systemSettings, bookingWindowDays: parseInt(e.target.value)})}
                      className="settings-page__form-input"
                      min="1"
                      max="365"
                    />
                    <span className="settings-page__form-help">How far in advance can customers book?</span>
                  </div>
                  <div className="settings-page__form-group">
                    <label className="settings-page__form-label">Max Bookings Per Day</label>
                    <input
                      type="number"
                      value={systemSettings.maxBookingsPerDay}
                      onChange={(e) => setSystemSettings({...systemSettings, maxBookingsPerDay: parseInt(e.target.value)})}
                      className="settings-page__form-input"
                      min="1"
                      max="100"
                    />
                    <span className="settings-page__form-help">Maximum appointments per day</span>
                  </div>
                </div>

                <div className="settings-page__form-row">
                  <div className="settings-page__form-group">
                    <label className="settings-page__form-label">Buffer Time (Minutes)</label>
                    <select
                      value={systemSettings.bufferTimeBetweenBookings}
                      onChange={(e) => setSystemSettings({...systemSettings, bufferTimeBetweenBookings: parseInt(e.target.value)})}
                      className="settings-page__form-select"
                    >
                      <option value={0}>No buffer</option>
                      <option value={5}>5 minutes</option>
                      <option value={10}>10 minutes</option>
                      <option value={15}>15 minutes</option>
                      <option value={30}>30 minutes</option>
                    </select>
                    <span className="settings-page__form-help">Time between appointments</span>
                  </div>
                  <div className="settings-page__form-group">
                    <label className="settings-page__form-label">Default Service Duration</label>
                    <select
                      value={systemSettings.defaultServiceDuration}
                      onChange={(e) => setSystemSettings({...systemSettings, defaultServiceDuration: parseInt(e.target.value)})}
                      className="settings-page__form-select"
                    >
                      <option value={15}>15 minutes</option>
                      <option value={30}>30 minutes</option>
                      <option value={45}>45 minutes</option>
                      <option value={60}>1 hour</option>
                      <option value={90}>1.5 hours</option>
                      <option value={120}>2 hours</option>
                    </select>
                    <span className="settings-page__form-help">Default appointment length</span>
                  </div>
                </div>

                <div className="settings-page__toggle-group">
                  <h3 className="settings-page__toggle-group-title">Booking Options</h3>
                  
                  <div className="settings-page__toggle-item">
                    <div className="settings-page__toggle-content">
                      <label className="settings-page__toggle-label">Allow Walk-ins</label>
                      <p className="settings-page__toggle-description">Accept customers without appointments</p>
                    </div>
                    <label className="settings-page__toggle">
                      <input
                        type="checkbox"
                        checked={systemSettings.allowWalkIns}
                        onChange={(e) => setSystemSettings({...systemSettings, allowWalkIns: e.target.checked})}
                      />
                      <span className="settings-page__toggle-slider"></span>
                    </label>
                  </div>

                  <div className="settings-page__toggle-item">
                    <div className="settings-page__toggle-content">
                      <label className="settings-page__toggle-label">Auto-Confirm Bookings</label>
                      <p className="settings-page__toggle-description">Automatically confirm new bookings</p>
                    </div>
                    <label className="settings-page__toggle">
                      <input
                        type="checkbox"
                        checked={systemSettings.autoConfirmBookings}
                        onChange={(e) => setSystemSettings({...systemSettings, autoConfirmBookings: e.target.checked})}
                      />
                      <span className="settings-page__toggle-slider"></span>
                    </label>
                  </div>
                </div>

                <div className="settings-page__system-info">
                  <h3 className="settings-page__system-info-title">System Information</h3>
                  <div className="settings-page__system-stats">
                    <div className="settings-page__system-stat">
                      <span className="settings-page__system-stat-label">Version</span>
                      <span className="settings-page__system-stat-value">2.1.0</span>
                    </div>
                    <div className="settings-page__system-stat">
                      <span className="settings-page__system-stat-label">Last Updated</span>
                      <span className="settings-page__system-stat-value">January 15, 2024</span>
                    </div>
                    <div className="settings-page__system-stat">
                      <span className="settings-page__system-stat-label">Database Size</span>
                      <span className="settings-page__system-stat-value">2.4 GB</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
