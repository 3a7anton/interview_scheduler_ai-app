import React from 'react';
import { motion } from 'framer-motion';
import './SidebarDemo.css';

const SidebarDemo: React.FC = () => {
  return (
    <div className="sidebar-demo">
      <motion.div 
        className="sidebar-demo__hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="sidebar-demo__title">
          🎯 Enhanced Navigation Features
        </h1>
        <p className="sidebar-demo__subtitle">
          Experience the new sidebar scrolling and mobile navigation improvements
        </p>
      </motion.div>

      <div className="sidebar-demo__features">
        <motion.div 
          className="sidebar-demo__feature-card"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <div className="sidebar-demo__feature-icon">📱</div>
          <h3>Mobile Navigation</h3>
          <p>Collapsed navbar on mobile with smooth animations and touch-friendly controls</p>
          <ul>
            <li>Touch-optimized button sizes</li>
            <li>Smooth slide-in animations</li>
            <li>Backdrop blur overlay</li>
            <li>Auto-close on route change</li>
          </ul>
        </motion.div>

        <motion.div 
          className="sidebar-demo__feature-card"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <div className="sidebar-demo__feature-icon">🖥️</div>
          <h3>Desktop Sidebar</h3>
          <p>Collapsible sidebar with scrolling support and tooltip navigation</p>
          <ul>
            <li>Smooth scrolling with custom scrollbars</li>
            <li>Collapse/expand functionality</li>
            <li>Icon-only mode with tooltips</li>
            <li>Dynamic width animations</li>
          </ul>
        </motion.div>

        <motion.div 
          className="sidebar-demo__feature-card"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <div className="sidebar-demo__feature-icon">♿</div>
          <h3>Accessibility</h3>
          <p>Built with accessibility and user preferences in mind</p>
          <ul>
            <li>Keyboard navigation support</li>
            <li>High contrast mode compatibility</li>
            <li>Reduced motion preferences</li>
            <li>Screen reader friendly</li>
          </ul>
        </motion.div>
      </div>

      <motion.div 
        className="sidebar-demo__instructions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <h2>🚀 How to Test</h2>
        <div className="sidebar-demo__instruction-grid">
          <div className="sidebar-demo__instruction">
            <strong>Desktop:</strong>
            <p>Look for the collapse button (◀/▶) in the sidebar header to toggle between expanded and collapsed states</p>
          </div>
          <div className="sidebar-demo__instruction">
            <strong>Mobile:</strong>
            <p>Use the menu button (☰) in the top header to open the sidebar. It will slide in from the left with a backdrop blur</p>
          </div>
          <div className="sidebar-demo__instruction">
            <strong>Scrolling:</strong>
            <p>Navigate through all menu items - the sidebar now has smooth scrolling with custom styled scrollbars</p>
          </div>
        </div>
      </motion.div>

      <motion.div 
        className="sidebar-demo__tech-details"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.5 }}
      >
        <h2>⚡ Technical Improvements</h2>
        <div className="sidebar-demo__tech-grid">
          <div className="sidebar-demo__tech-item">
            <h4>🎨 Animation System</h4>
            <p>Framer Motion with spring physics and cubic-bezier easing</p>
          </div>
          <div className="sidebar-demo__tech-item">
            <h4>📐 Responsive Design</h4>
            <p>Breakpoint-based behavior with mobile-first approach</p>
          </div>
          <div className="sidebar-demo__tech-item">
            <h4>🎯 Performance</h4>
            <p>Hardware-accelerated transforms and efficient re-renders</p>
          </div>
          <div className="sidebar-demo__tech-item">
            <h4>🔧 State Management</h4>
            <p>React hooks with localStorage persistence and window resize handling</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SidebarDemo;
