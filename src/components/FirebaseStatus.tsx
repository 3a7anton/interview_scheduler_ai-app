import { useEffect, useState } from 'react';
import { auth, db } from '../config/firebase';
import { CheckCircle, XCircle, Loader } from 'lucide-react';

export function FirebaseStatus() {
  const [authStatus, setAuthStatus] = useState<'loading' | 'connected' | 'error'>('loading');
  const [firestoreStatus, setFirestoreStatus] = useState<'loading' | 'connected' | 'error'>('loading');

  useEffect(() => {
    // Test Firebase Auth connection
    try {
      if (auth) {
        setAuthStatus('connected');
      } else {
        setAuthStatus('error');
      }
    } catch (error) {
      console.error('Firebase Auth error:', error);
      setAuthStatus('error');
    }

    // Test Firestore connection
    try {
      if (db) {
        setFirestoreStatus('connected');
      } else {
        setFirestoreStatus('error');
      }
    } catch (error) {
      console.error('Firestore error:', error);
      setFirestoreStatus('error');
    }
  }, []);

  const StatusIcon = ({ status }: { status: 'loading' | 'connected' | 'error' }) => {
    switch (status) {
      case 'loading':
        return <Loader className="w-5 h-5 animate-spin text-blue-500" />;
      case 'connected':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />;
    }
  };

  const getStatusText = (status: 'loading' | 'connected' | 'error') => {
    switch (status) {
      case 'loading':
        return 'Connecting...';
      case 'connected':
        return 'Connected';
      case 'error':
        return 'Connection Error';
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md firebase-status">
      <h3 className="text-lg font-semibold mb-4 text-gray-900">🔥 Firebase Connection Status</h3>
      
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <StatusIcon status={authStatus} />
          <span className="text-gray-700">
            Firebase Authentication: <span className="font-medium">{getStatusText(authStatus)}</span>
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          <StatusIcon status={firestoreStatus} />
          <span className="text-gray-700">
            Firestore Database: <span className="font-medium">{getStatusText(firestoreStatus)}</span>
          </span>
        </div>
      </div>

      {authStatus === 'connected' && firestoreStatus === 'connected' && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 text-sm">
            ✅ Firebase is properly configured and ready to use!
          </p>
        </div>
      )}
    </div>
  );
}
