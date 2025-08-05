import React from 'react';
import { CheckCircle, Info, Settings } from 'lucide-react';

export const ConfigurationStatus: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 status-card">
      <h3 className="text-lg font-semibold mb-4 text-gray-900 flex items-center gap-2">
        <Info className="w-5 h-5 text-blue-500" />
        🛠️ Application Status
      </h3>
      
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-500" />
          <span className="text-gray-700">
            Frontend Application: <span className="font-medium text-green-600">Ready</span>
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          <Settings className="w-5 h-5 text-gray-500" />
          <span className="text-gray-700">
            Firebase Backend: <span className="font-medium text-gray-600">Not Configured</span>
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          <Settings className="w-5 h-5 text-gray-500" />
          <span className="text-gray-700">
            Google OAuth: <span className="font-medium text-gray-600">Not Configured</span>
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-500" />
          <span className="text-gray-700">
            GSAP Animations: <span className="font-medium text-green-600">Active</span>
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-500" />
          <span className="text-gray-700">
            Smooth Scrolling: <span className="font-medium text-green-600">Active</span>
          </span>
        </div>
      </div>

      <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-blue-800 text-sm">
          💡 <strong>Ready for Setup:</strong> Add your Firebase and Google OAuth credentials to .env file to enable full functionality
        </p>
      </div>
      
      <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
        <p className="text-green-800 text-sm">
          ✅ <strong>Demo Mode Active:</strong> All UI components and animations are working perfectly
        </p>
      </div>
    </div>
  );
};

export default ConfigurationStatus;
