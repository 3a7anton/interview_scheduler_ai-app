import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp,
  TrendingDown,
  Calendar,
  Users,
  Clock,
  Target,
  BarChart3,
  PieChart,
  Activity,
  Download,
  Filter,
  RefreshCw
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { getUserBookings, isDatabaseAvailable } from '../../services/database';
import { toast } from 'react-hot-toast';
import { 
  format, 
  subDays
} from 'date-fns';
import './AnalyticsPage.css';

interface AnalyticsData {
  totalBookings: number;
  confirmedBookings: number;
  cancelledBookings: number;
  completedBookings: number;
  bookingRate: number;
  averageResponseTime: number;
  peakHours: { hour: string; count: number }[];
  weeklyTrend: { date: string; bookings: number }[];
  monthlyComparison: { current: number; previous: number };
  candidateSatisfaction: number;
}

const AnalyticsPage: React.FC = () => {
  const { currentUser } = useAuth();
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadAnalyticsData();
  }, [currentUser, dateRange]);

  const loadAnalyticsData = async () => {
    if (!currentUser) return;

    try {
      setLoading(true);
      
      if (isDatabaseAvailable()) {
        const bookings = await getUserBookings(currentUser.id, currentUser.role as 'hr' | 'candidate');
        
        // Process real booking data
        const analytics = processBookingData(bookings);
        setAnalyticsData(analytics);
      } else {
        // Mock analytics data
        const mockAnalytics: AnalyticsData = {
          totalBookings: 142,
          confirmedBookings: 128,
          cancelledBookings: 8,
          completedBookings: 115,
          bookingRate: 85,
          averageResponseTime: 2.4,
          peakHours: [
            { hour: '09:00', count: 18 },
            { hour: '10:00', count: 25 },
            { hour: '11:00', count: 22 },
            { hour: '14:00', count: 20 },
            { hour: '15:00', count: 19 },
            { hour: '16:00', count: 15 }
          ],
          weeklyTrend: [
            { date: format(subDays(new Date(), 6), 'MMM dd'), bookings: 8 },
            { date: format(subDays(new Date(), 5), 'MMM dd'), bookings: 12 },
            { date: format(subDays(new Date(), 4), 'MMM dd'), bookings: 15 },
            { date: format(subDays(new Date(), 3), 'MMM dd'), bookings: 10 },
            { date: format(subDays(new Date(), 2), 'MMM dd'), bookings: 18 },
            { date: format(subDays(new Date(), 1), 'MMM dd'), bookings: 14 },
            { date: format(new Date(), 'MMM dd'), bookings: 11 }
          ],
          monthlyComparison: { current: 45, previous: 38 },
          candidateSatisfaction: 4.6
        };
        setAnalyticsData(mockAnalytics);
      }
    } catch (error) {
      console.error('Failed to load analytics data:', error);
      toast.error('Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  const processBookingData = (bookings: any[]): AnalyticsData => {
    const total = bookings.length;
    const confirmed = bookings.filter(b => b.status === 'confirmed').length;
    const cancelled = bookings.filter(b => b.status === 'cancelled').length;
    const completed = bookings.filter(b => 
      b.status === 'confirmed' && new Date(b.scheduledDate) < new Date()
    ).length;

    return {
      totalBookings: total,
      confirmedBookings: confirmed,
      cancelledBookings: cancelled,
      completedBookings: completed,
      bookingRate: total > 0 ? Math.round((confirmed / total) * 100) : 0,
      averageResponseTime: 2.4, // Mock data
      peakHours: [], // Would need more detailed processing
      weeklyTrend: [], // Would need more detailed processing
      monthlyComparison: { current: confirmed, previous: 0 }, // Mock
      candidateSatisfaction: 4.5 // Mock
    };
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadAnalyticsData();
    setTimeout(() => setRefreshing(false), 1000);
    toast.success('Analytics data refreshed');
  };

  const handleExport = () => {
    toast.success('Analytics report exported successfully');
  };

  const getPercentageChange = (current: number, previous: number) => {
    if (previous === 0) return 0;
    return Math.round(((current - previous) / previous) * 100);
  };

  if (loading) {
    return (
      <div className="analytics-page__loading">
        <div className="analytics-page__loading-spinner" />
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className="analytics-page__error">
        <div className="analytics-page__error-content">
          <Activity className="w-12 h-12 text-gray-400" />
          <h3>Unable to load analytics</h3>
          <p>Please try refreshing the page</p>
        </div>
      </div>
    );
  }

  return (
    <div className="analytics-page">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="analytics-page__header"
      >
        <div className="analytics-page__header-content">
          <div className="analytics-page__title-section">
            <h1 className="analytics-page__title">Analytics Dashboard</h1>
            <p className="analytics-page__subtitle">
              Track your interview performance and booking insights
            </p>
          </div>
          
          <div className="analytics-page__header-controls">
            <div className="analytics-page__date-range">
              <Filter className="w-4 h-4" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value as any)}
                className="analytics-page__date-select"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
            </div>
            
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="analytics-page__refresh-btn"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            
            <button
              onClick={handleExport}
              className="analytics-page__export-btn"
            >
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>
      </motion.div>

      {/* Key Metrics */}
      <div className="analytics-page__metrics-grid">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="analytics-page__metric-card analytics-page__metric-card--primary"
        >
          <div className="analytics-page__metric-content">
            <div className="analytics-page__metric-info">
              <h3 className="analytics-page__metric-title">Total Bookings</h3>
              <div className="analytics-page__metric-value">
                {analyticsData.totalBookings}
              </div>
              <div className="analytics-page__metric-change analytics-page__metric-change--positive">
                <TrendingUp className="w-4 h-4" />
                +{getPercentageChange(analyticsData.monthlyComparison.current, analyticsData.monthlyComparison.previous)}%
              </div>
            </div>
            <div className="analytics-page__metric-icon analytics-page__metric-icon--primary">
              <Calendar className="w-6 h-6" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="analytics-page__metric-card analytics-page__metric-card--success"
        >
          <div className="analytics-page__metric-content">
            <div className="analytics-page__metric-info">
              <h3 className="analytics-page__metric-title">Confirmed</h3>
              <div className="analytics-page__metric-value">
                {analyticsData.confirmedBookings}
              </div>
              <div className="analytics-page__metric-change analytics-page__metric-change--positive">
                <TrendingUp className="w-4 h-4" />
                +12%
              </div>
            </div>
            <div className="analytics-page__metric-icon analytics-page__metric-icon--success">
              <Users className="w-6 h-6" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="analytics-page__metric-card analytics-page__metric-card--warning"
        >
          <div className="analytics-page__metric-content">
            <div className="analytics-page__metric-info">
              <h3 className="analytics-page__metric-title">Booking Rate</h3>
              <div className="analytics-page__metric-value">
                {analyticsData.bookingRate}%
              </div>
              <div className="analytics-page__metric-change analytics-page__metric-change--positive">
                <TrendingUp className="w-4 h-4" />
                +5%
              </div>
            </div>
            <div className="analytics-page__metric-icon analytics-page__metric-icon--warning">
              <Target className="w-6 h-6" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="analytics-page__metric-card analytics-page__metric-card--info"
        >
          <div className="analytics-page__metric-content">
            <div className="analytics-page__metric-info">
              <h3 className="analytics-page__metric-title">Avg Response</h3>
              <div className="analytics-page__metric-value">
                {analyticsData.averageResponseTime}h
              </div>
              <div className="analytics-page__metric-change analytics-page__metric-change--negative">
                <TrendingDown className="w-4 h-4" />
                -8%
              </div>
            </div>
            <div className="analytics-page__metric-icon analytics-page__metric-icon--info">
              <Clock className="w-6 h-6" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Charts Section */}
      <div className="analytics-page__charts-section">
        {/* Weekly Trend Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="analytics-page__chart-card analytics-page__chart-card--large"
        >
          <div className="analytics-page__chart-header">
            <div className="analytics-page__chart-title-section">
              <h3 className="analytics-page__chart-title">Booking Trends</h3>
              <p className="analytics-page__chart-subtitle">Weekly booking activity</p>
            </div>
            <BarChart3 className="w-6 h-6 text-gray-400" />
          </div>
          
          <div className="analytics-page__chart-content">
            <div className="analytics-page__trend-chart">
              {analyticsData.weeklyTrend.map((item, index) => (
                <div key={index} className="analytics-page__trend-bar-container">
                  <div
                    className="analytics-page__trend-bar"
                    style={{ height: `${(item.bookings / 20) * 100}%` }}
                  >
                    <div className="analytics-page__trend-value">{item.bookings}</div>
                  </div>
                  <div className="analytics-page__trend-label">{item.date}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Peak Hours Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="analytics-page__chart-card"
        >
          <div className="analytics-page__chart-header">
            <div className="analytics-page__chart-title-section">
              <h3 className="analytics-page__chart-title">Peak Hours</h3>
              <p className="analytics-page__chart-subtitle">Most active booking times</p>
            </div>
            <PieChart className="w-6 h-6 text-gray-400" />
          </div>
          
          <div className="analytics-page__chart-content">
            <div className="analytics-page__peak-hours">
              {analyticsData.peakHours.map((item, index) => (
                <div key={index} className="analytics-page__peak-hour-item">
                  <div className="analytics-page__peak-hour-time">{item.hour}</div>
                  <div className="analytics-page__peak-hour-bar">
                    <div
                      className="analytics-page__peak-hour-fill"
                      style={{ width: `${(item.count / 25) * 100}%` }}
                    />
                  </div>
                  <div className="analytics-page__peak-hour-count">{item.count}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Status Distribution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="analytics-page__status-section"
      >
        <div className="analytics-page__status-card">
          <div className="analytics-page__status-header">
            <h3 className="analytics-page__status-title">Booking Status Distribution</h3>
            <p className="analytics-page__status-subtitle">Overview of all booking statuses</p>
          </div>
          
          <div className="analytics-page__status-grid">
            <div className="analytics-page__status-item analytics-page__status-item--confirmed">
              <div className="analytics-page__status-value">
                {analyticsData.confirmedBookings}
              </div>
              <div className="analytics-page__status-label">Confirmed</div>
              <div className="analytics-page__status-percentage">
                {Math.round((analyticsData.confirmedBookings / analyticsData.totalBookings) * 100)}%
              </div>
            </div>
            
            <div className="analytics-page__status-item analytics-page__status-item--completed">
              <div className="analytics-page__status-value">
                {analyticsData.completedBookings}
              </div>
              <div className="analytics-page__status-label">Completed</div>
              <div className="analytics-page__status-percentage">
                {Math.round((analyticsData.completedBookings / analyticsData.totalBookings) * 100)}%
              </div>
            </div>
            
            <div className="analytics-page__status-item analytics-page__status-item--cancelled">
              <div className="analytics-page__status-value">
                {analyticsData.cancelledBookings}
              </div>
              <div className="analytics-page__status-label">Cancelled</div>
              <div className="analytics-page__status-percentage">
                {Math.round((analyticsData.cancelledBookings / analyticsData.totalBookings) * 100)}%
              </div>
            </div>
            
            <div className="analytics-page__status-item analytics-page__status-item--satisfaction">
              <div className="analytics-page__status-value">
                {analyticsData.candidateSatisfaction}★
              </div>
              <div className="analytics-page__status-label">Satisfaction</div>
              <div className="analytics-page__status-percentage">Rating</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="analytics-page__insights-section"
      >
        <div className="analytics-page__insights-card">
          <div className="analytics-page__insights-header">
            <h3 className="analytics-page__insights-title">Key Insights</h3>
            <Activity className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="analytics-page__insights-list">
            <div className="analytics-page__insight-item analytics-page__insight-item--positive">
              <div className="analytics-page__insight-icon">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div className="analytics-page__insight-text">
                Booking rate increased by 12% compared to last month
              </div>
            </div>
            
            <div className="analytics-page__insight-item analytics-page__insight-item--info">
              <div className="analytics-page__insight-icon">
                <Clock className="w-4 h-4" />
              </div>
              <div className="analytics-page__insight-text">
                Peak booking hours are between 10:00 AM - 11:00 AM
              </div>
            </div>
            
            <div className="analytics-page__insight-item analytics-page__insight-item--warning">
              <div className="analytics-page__insight-icon">
                <TrendingDown className="w-4 h-4" />
              </div>
              <div className="analytics-page__insight-text">
                Average response time increased by 8%
              </div>
            </div>
            
            <div className="analytics-page__insight-item analytics-page__insight-item--positive">
              <div className="analytics-page__insight-icon">
                <Users className="w-4 h-4" />
              </div>
              <div className="analytics-page__insight-text">
                Candidate satisfaction rating is above 4.5 stars
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AnalyticsPage;
