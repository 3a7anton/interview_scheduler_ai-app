import { useState, useEffect } from 'react'
import { GoogleLogin, googleLogout } from '@react-oauth/google'
import type { CredentialResponse } from '@react-oauth/google'
import { jwtDecode } from 'jwt-decode'
import { User, LogOut, Shield } from 'lucide-react'

interface GoogleUser {
  aud: string
  azp: string
  email: string
  email_verified: boolean
  exp: number
  family_name: string
  given_name: string
  iss: string
  jti: string
  name: string
  nbf: number
  picture: string
  sub: string
}

interface GoogleOAuthSetupProps {
  onUserChange?: (user: GoogleUser | null) => void
}

export default function GoogleOAuthSetup({ onUserChange }: GoogleOAuthSetupProps) {
  const [user, setUser] = useState<GoogleUser | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Check if user is already logged in (stored in localStorage)
    const savedUser = localStorage.getItem('googleUser')
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser)
        setUser(parsedUser)
        onUserChange?.(parsedUser)
      } catch (error) {
        console.error('Error parsing saved user:', error)
        localStorage.removeItem('googleUser')
      }
    }
  }, [onUserChange])

  const handleLoginSuccess = (credentialResponse: CredentialResponse) => {
    if (credentialResponse.credential) {
      setIsLoading(true)
      try {
        const decoded = jwtDecode<GoogleUser>(credentialResponse.credential)
        console.log('Google OAuth Success:', decoded)
        
        setUser(decoded)
        localStorage.setItem('googleUser', JSON.stringify(decoded))
        onUserChange?.(decoded)
      } catch (error) {
        console.error('Error decoding JWT:', error)
      } finally {
        setIsLoading(false)
      }
    }
  }

  const handleLoginError = () => {
    console.error('Google OAuth Error')
    setIsLoading(false)
  }

  const handleLogout = () => {
    googleLogout()
    setUser(null)
    localStorage.removeItem('googleUser')
    onUserChange?.(null)
    console.log('User logged out')
  }

  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID

  if (!clientId || clientId === 'your_google_client_id_here') {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="w-6 h-6 text-yellow-600" />
          <h3 className="text-lg font-semibold text-yellow-800">Google OAuth Setup Required</h3>
        </div>
        
        <div className="space-y-4 text-yellow-700">
          <p className="font-medium">Follow these steps to set up Google OAuth:</p>
          
          <ol className="list-decimal list-inside space-y-3 ml-4">
            <li>
              <strong>Go to Google Cloud Console:</strong>
              <br />
              <a 
                href="https://console.developers.google.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                https://console.developers.google.com/
              </a>
            </li>
            
            <li>
              <strong>Create or Select a Project:</strong>
              <br />
              Create a new project or select your existing "interview-scheduler-app" project
            </li>
            
            <li>
              <strong>Enable Google+ API:</strong>
              <br />
              Go to "APIs & Services" → "Library" → Search for "Google+ API" → Enable it
            </li>
            
            <li>
              <strong>Create OAuth 2.0 Credentials:</strong>
              <br />
              Go to "APIs & Services" → "Credentials" → "Create Credentials" → "OAuth 2.0 Client IDs"
            </li>
            
            <li>
              <strong>Configure OAuth Consent Screen:</strong>
              <br />
              Fill in your app name, user support email, and developer contact info
            </li>
            
            <li>
              <strong>Set Authorized Origins:</strong>
              <br />
              Add these URLs:
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                <li><code>http://localhost:5174</code></li>
                <li><code>http://localhost:3000</code></li>
                <li>Your production domain (when ready)</li>
              </ul>
            </li>
            
            <li>
              <strong>Copy Client ID:</strong>
              <br />
              Copy the generated Client ID and update your <code>.env</code> file:
              <br />
              <code className="bg-yellow-100 px-2 py-1 rounded mt-1 inline-block">
                VITE_GOOGLE_CLIENT_ID=your_actual_client_id_here
              </code>
            </li>
            
            <li>
              <strong>Restart Development Server:</strong>
              <br />
              Stop and restart your Vite dev server to load the new environment variables
            </li>
          </ol>
          
          <div className="bg-yellow-100 p-4 rounded-lg mt-6">
            <p className="font-medium text-yellow-800">💡 Quick Setup Tip:</p>
            <p className="text-yellow-700 mt-1">
              Make sure to add both localhost:5174 and localhost:3000 as authorized origins 
              to handle different development scenarios.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <User className="w-6 h-6 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-800">Google Authentication</h3>
      </div>

      {!user ? (
        <div className="space-y-4">
          <p className="text-gray-600 text-sm mb-4">
            Sign in with your Google account to access Interview Scheduler Pro
          </p>
          
          {isLoading ? (
            <div className="flex items-center justify-center py-4">
              <div className="animate-spin rounded-full w-6 h-6 border-b-2 border-blue-600"></div>
              <span className="ml-2 text-gray-600">Signing in...</span>
            </div>
          ) : (
            <GoogleLogin
              onSuccess={handleLoginSuccess}
              onError={handleLoginError}
              theme="outline"
              size="large"
              text="signin_with"
              shape="rectangular"
            />
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
            <img 
              src={user.picture} 
              alt={user.name}
              className="w-12 h-12 rounded-full"
            />
            <div className="flex-1">
              <p className="font-medium text-green-800">{user.name}</p>
              <p className="text-sm text-green-600">{user.email}</p>
            </div>
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      )}
    </div>
  )
}
