import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { Mail, Send, CheckCircle, AlertCircle, Settings } from 'lucide-react'

interface EmailJSSetupProps {
  // Props can be added here if needed in the future
}

interface EmailFormData {
  from_name: string
  from_email: string
  to_email: string
  subject: string
  message: string
}

export default function EmailJSSetup({}: EmailJSSetupProps) {
  const [formData, setFormData] = useState<EmailFormData>({
    from_name: '',
    from_email: '',
    to_email: '',
    subject: '',
    message: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

  const isConfigured = serviceId && templateId && publicKey && 
    serviceId !== 'your_emailjs_service_id_here' &&
    templateId !== 'your_emailjs_template_id_here' &&
    publicKey !== 'your_emailjs_public_key_here'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isConfigured) return

    setIsLoading(true)
    setStatus('idle')

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.from_name,
          from_email: formData.from_email,
          to_email: formData.to_email,
          subject: formData.subject,
          message: formData.message,
          reply_to: formData.from_email
        },
        publicKey
      )

      setStatus('success')
      setMessage('Email sent successfully!')
      setFormData({
        from_name: '',
        from_email: '',
        to_email: '',
        subject: '',
        message: ''
      })
    } catch (error) {
      setStatus('error')
      setMessage('Failed to send email. Please try again.')
      console.error('EmailJS Error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  if (!isConfigured) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <Settings className="w-6 h-6 text-blue-600" />
          <h3 className="text-lg font-semibold text-blue-800">EmailJS Setup Required</h3>
        </div>
        
        <div className="space-y-4 text-blue-700">
          <p className="font-medium">Follow these steps to set up EmailJS:</p>
          
          <ol className="list-decimal list-inside space-y-3 ml-4">
            <li>
              <strong>Create EmailJS Account:</strong>
              <br />
              <a 
                href="https://www.emailjs.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                Sign up at emailjs.com
              </a>
            </li>
            
            <li>
              <strong>Add Email Service:</strong>
              <br />
              Go to "Email Services" → "Add New Service" → Choose Gmail/Outlook/etc.
            </li>
            
            <li>
              <strong>Create Email Template:</strong>
              <br />
              Go to "Email Templates" → "Create New Template"
              <br />
              <div className="bg-blue-100 p-3 rounded mt-2">
                <p className="font-medium">Recommended template variables:</p>
                <ul className="list-disc list-inside mt-1 text-sm">
                  <li><code>{'{{from_name}}'}</code> - Sender's name</li>
                  <li><code>{'{{from_email}}'}</code> - Sender's email</li>
                  <li><code>{'{{to_email}}'}</code> - Recipient's email</li>
                  <li><code>{'{{subject}}'}</code> - Email subject</li>
                  <li><code>{'{{message}}'}</code> - Email message</li>
                </ul>
              </div>
            </li>
            
            <li>
              <strong>Get Your Credentials:</strong>
              <br />
              <ul className="list-disc list-inside ml-4 mt-1">
                <li><strong>Service ID:</strong> From "Email Services" page</li>
                <li><strong>Template ID:</strong> From "Email Templates" page</li>
                <li><strong>Public Key:</strong> From "Account" → "General" → "Public Key"</li>
              </ul>
            </li>
            
            <li>
              <strong>Update Environment Variables:</strong>
              <br />
              Add your credentials to <code>.env</code> file:
              <pre className="bg-blue-100 p-2 rounded mt-1 text-sm overflow-x-auto">
{`VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here`}
              </pre>
            </li>
            
            <li>
              <strong>Restart Development Server:</strong>
              <br />
              Stop and restart Vite to load new environment variables
            </li>
          </ol>
          
          <div className="bg-blue-100 p-4 rounded-lg mt-6">
            <p className="font-medium text-blue-800">💡 Pro Tips:</p>
            <ul className="text-blue-700 mt-1 space-y-1">
              <li>• EmailJS free plan allows 200 emails/month</li>
              <li>• Test your template thoroughly before going live</li>
              <li>• Consider rate limiting to prevent spam</li>
              <li>• Use validation for email addresses</li>
            </ul>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Mail className="w-6 h-6 text-purple-600" />
        <h3 className="text-lg font-semibold text-gray-800">Send Test Email</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="from_name" className="block text-sm font-medium text-gray-700 mb-1">
              Your Name
            </label>
            <input
              type="text"
              id="from_name"
              name="from_name"
              value={formData.from_name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="John Doe"
            />
          </div>
          
          <div>
            <label htmlFor="from_email" className="block text-sm font-medium text-gray-700 mb-1">
              Your Email
            </label>
            <input
              type="email"
              id="from_email"
              name="from_email"
              value={formData.from_email}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="john@example.com"
            />
          </div>
        </div>

        <div>
          <label htmlFor="to_email" className="block text-sm font-medium text-gray-700 mb-1">
            Send To
          </label>
          <input
            type="email"
            id="to_email"
            name="to_email"
            value={formData.to_email}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            placeholder="recipient@example.com"
          />
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            placeholder="Test Email from Interview Scheduler Pro"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            placeholder="This is a test email from the Interview Scheduler Pro app!"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full w-4 h-4 border-b-2 border-white"></div>
              Sending...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Send Test Email
            </>
          )}
        </button>
      </form>

      {status !== 'idle' && (
        <div className={`mt-4 p-4 rounded-lg flex items-center gap-2 ${
          status === 'success' 
            ? 'bg-green-50 text-green-700 border border-green-200' 
            : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          {status === 'success' ? (
            <CheckCircle className="w-5 h-5" />
          ) : (
            <AlertCircle className="w-5 h-5" />
          )}
          <p>{message}</p>
        </div>
      )}

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-medium text-gray-800 mb-2">Configuration Status:</h4>
        <div className="space-y-1 text-sm">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span>Service ID: {serviceId}</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span>Template ID: {templateId}</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span>Public Key: {publicKey?.substring(0, 10)}...</span>
          </div>
        </div>
      </div>
    </div>
  )
}
