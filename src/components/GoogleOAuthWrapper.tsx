import { GoogleOAuthProvider } from '@react-oauth/google'
import type { ReactNode } from 'react'

interface GoogleOAuthWrapperProps {
  children: ReactNode
}

export default function GoogleOAuthWrapper({ children }: GoogleOAuthWrapperProps) {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID

  // If no client ID is configured, render children without OAuth provider
  if (!clientId || clientId === 'your_google_client_id_here') {
    return <>{children}</>
  }

  return (
    <GoogleOAuthProvider clientId={clientId}>
      {children}
    </GoogleOAuthProvider>
  )
}
