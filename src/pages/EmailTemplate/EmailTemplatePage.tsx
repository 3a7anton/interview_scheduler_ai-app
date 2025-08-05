import React, { useState, useEffect } from 'react';
import './EmailTemplatePage.css';

interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  type: 'confirmation' | 'reminder' | 'cancellation' | 'follow-up';
  isDefault: boolean;
  createdAt: Date;
  lastModified: Date;
  variables: string[];
}

interface EmailPreview {
  subject: string;
  body: string;
}

const EmailTemplatePage: React.FC = () => {
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [previewData, setPreviewData] = useState<EmailPreview | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    body: '',
    type: 'confirmation' as EmailTemplate['type']
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  // Mock data
  useEffect(() => {
    setTimeout(() => {
      const mockTemplates: EmailTemplate[] = [
        {
          id: '1',
          name: 'Booking Confirmation',
          subject: 'Your appointment is confirmed - {date} at {time}',
          body: `Dear {customerName},

Thank you for booking with us! Your appointment has been confirmed.

📅 Date: {date}
🕐 Time: {time}
👤 Service Provider: {providerName}
💼 Service: {serviceName}
💰 Price: {price}

📍 Location:
{businessAddress}

📋 What to expect:
- Please arrive 10 minutes early
- Bring a valid ID
- Wear comfortable clothing

Need to make changes? Click here: {rescheduleLink}
Need to cancel? Click here: {cancelLink}

We look forward to seeing you!

Best regards,
{businessName}
{businessPhone}
{businessEmail}`,
          type: 'confirmation',
          isDefault: true,
          createdAt: new Date('2024-01-15'),
          lastModified: new Date('2024-01-20'),
          variables: ['customerName', 'date', 'time', 'providerName', 'serviceName', 'price', 'businessAddress', 'rescheduleLink', 'cancelLink', 'businessName', 'businessPhone', 'businessEmail']
        },
        {
          id: '2',
          name: 'Appointment Reminder',
          subject: 'Reminder: Your appointment tomorrow at {time}',
          body: `Hi {customerName},

This is a friendly reminder about your upcoming appointment:

📅 Tomorrow, {date}
🕐 {time}
👤 With {providerName}
💼 {serviceName}

📍 Location: {businessAddress}

⏰ Please arrive 10 minutes early to ensure we can start on time.

Need to reschedule? {rescheduleLink}
Need to cancel? {cancelLink}

See you soon!

{businessName}
{businessPhone}`,
          type: 'reminder',
          isDefault: true,
          createdAt: new Date('2024-01-10'),
          lastModified: new Date('2024-01-18'),
          variables: ['customerName', 'date', 'time', 'providerName', 'serviceName', 'businessAddress', 'rescheduleLink', 'cancelLink', 'businessName', 'businessPhone']
        },
        {
          id: '3',
          name: 'Cancellation Notice',
          subject: 'Appointment Cancelled - {date} at {time}',
          body: `Dear {customerName},

Your appointment has been cancelled as requested.

Cancelled Appointment Details:
📅 Date: {date}
🕐 Time: {time}
💼 Service: {serviceName}

If you cancelled by mistake or would like to reschedule, please contact us immediately at {businessPhone} or click here to book again: {bookingLink}

💰 Refund Information:
{refundDetails}

We hope to see you again soon!

Best regards,
{businessName}
{businessEmail}`,
          type: 'cancellation',
          isDefault: true,
          createdAt: new Date('2024-01-08'),
          lastModified: new Date('2024-01-16'),
          variables: ['customerName', 'date', 'time', 'serviceName', 'businessPhone', 'bookingLink', 'refundDetails', 'businessName', 'businessEmail']
        },
        {
          id: '4',
          name: 'Thank You & Follow-up',
          subject: 'Thank you for choosing us! How was your experience?',
          body: `Hi {customerName},

Thank you for visiting us on {date}! We hope you had a wonderful experience with {providerName}.

💭 We'd love to hear about your experience:
{reviewLink}

🎯 Your feedback helps us improve our services and helps other customers make informed decisions.

💰 Special Offer:
Book your next appointment within 30 days and get 10% off!
Use code: RETURN10
{bookingLink}

📱 Stay Connected:
Follow us on social media for tips, updates, and special offers:
{socialLinks}

Thank you for being a valued customer!

Warm regards,
{businessName}
{businessPhone}
{businessEmail}`,
          type: 'follow-up',
          isDefault: false,
          createdAt: new Date('2024-01-05'),
          lastModified: new Date('2024-01-22'),
          variables: ['customerName', 'date', 'providerName', 'reviewLink', 'bookingLink', 'socialLinks', 'businessName', 'businessPhone', 'businessEmail']
        }
      ];
      setTemplates(mockTemplates);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || template.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleSelectTemplate = (template: EmailTemplate) => {
    setSelectedTemplate(template);
    setFormData({
      name: template.name,
      subject: template.subject,
      body: template.body,
      type: template.type
    });
    setIsEditing(false);
    setIsCreating(false);
  };

  const handleCreateNew = () => {
    setSelectedTemplate(null);
    setFormData({
      name: '',
      subject: '',
      body: '',
      type: 'confirmation'
    });
    setIsCreating(true);
    setIsEditing(true);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (isCreating) {
      const newTemplate: EmailTemplate = {
        id: Date.now().toString(),
        name: formData.name,
        subject: formData.subject,
        body: formData.body,
        type: formData.type,
        isDefault: false,
        createdAt: new Date(),
        lastModified: new Date(),
        variables: extractVariables(formData.subject + ' ' + formData.body)
      };
      setTemplates([...templates, newTemplate]);
      setSelectedTemplate(newTemplate);
    } else if (selectedTemplate) {
      const updatedTemplate = {
        ...selectedTemplate,
        name: formData.name,
        subject: formData.subject,
        body: formData.body,
        type: formData.type,
        lastModified: new Date(),
        variables: extractVariables(formData.subject + ' ' + formData.body)
      };
      setTemplates(templates.map(t => t.id === selectedTemplate.id ? updatedTemplate : t));
      setSelectedTemplate(updatedTemplate);
    }
    setIsEditing(false);
    setIsCreating(false);
  };

  const handleCancel = () => {
    if (selectedTemplate) {
      setFormData({
        name: selectedTemplate.name,
        subject: selectedTemplate.subject,
        body: selectedTemplate.body,
        type: selectedTemplate.type
      });
    }
    setIsEditing(false);
    setIsCreating(false);
  };

  const handleDelete = (templateId: string) => {
    setTemplates(templates.filter(t => t.id !== templateId));
    if (selectedTemplate && selectedTemplate.id === templateId) {
      setSelectedTemplate(null);
    }
  };

  const handlePreview = () => {
    const sampleData = {
      customerName: 'John Smith',
      date: 'Monday, January 29, 2024',
      time: '2:00 PM',
      providerName: 'Sarah Johnson',
      serviceName: 'Hair Cut & Style',
      price: '$65.00',
      businessName: 'Bella Beauty Salon',
      businessAddress: '123 Main Street, City, State 12345',
      businessPhone: '(555) 123-4567',
      businessEmail: 'info@bellasalon.com'
    };

    const previewSubject = replaceVariables(formData.subject, sampleData);
    const previewBody = replaceVariables(formData.body, sampleData);

    setPreviewData({ subject: previewSubject, body: previewBody });
    setShowPreview(true);
  };

  const extractVariables = (text: string): string[] => {
    const matches = text.match(/\{([^}]+)\}/g);
    return matches ? [...new Set(matches.map(match => match.slice(1, -1)))] : [];
  };

  const replaceVariables = (text: string, data: Record<string, string>): string => {
    return text.replace(/\{([^}]+)\}/g, (match, variable) => {
      return data[variable] || match;
    });
  };

  const getTypeColor = (type: EmailTemplate['type']) => {
    switch (type) {
      case 'confirmation': return 'primary';
      case 'reminder': return 'warning';
      case 'cancellation': return 'danger';
      case 'follow-up': return 'success';
      default: return 'primary';
    }
  };

  const getTypeIcon = (type: EmailTemplate['type']) => {
    switch (type) {
      case 'confirmation': return '✅';
      case 'reminder': return '⏰';
      case 'cancellation': return '❌';
      case 'follow-up': return '💌';
      default: return '📧';
    }
  };

  if (loading) {
    return (
      <div className="email-template-page">
        <div className="email-template-page__loading">
          <div className="email-template-page__loading-spinner"></div>
          <p>Loading email templates...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="email-template-page">
      <div className="email-template-page__header">
        <div className="email-template-page__header-content">
          <div className="email-template-page__title-section">
            <h1 className="email-template-page__title">Email Templates</h1>
            <p className="email-template-page__subtitle">
              Manage and customize your automated email communications
            </p>
          </div>
          <div className="email-template-page__header-actions">
            <button 
              className="email-template-page__create-btn"
              onClick={handleCreateNew}
            >
              <span>➕</span>
              Create Template
            </button>
          </div>
        </div>
      </div>

      <div className="email-template-page__content">
        <div className="email-template-page__sidebar">
          <div className="email-template-page__filters">
            <div className="email-template-page__search">
              <input
                type="text"
                placeholder="Search templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="email-template-page__search-input"
              />
              <span className="email-template-page__search-icon">🔍</span>
            </div>
            
            <div className="email-template-page__filter-group">
              <label className="email-template-page__filter-label">Filter by Type</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="email-template-page__filter-select"
              >
                <option value="all">All Types</option>
                <option value="confirmation">Confirmation</option>
                <option value="reminder">Reminder</option>
                <option value="cancellation">Cancellation</option>
                <option value="follow-up">Follow-up</option>
              </select>
            </div>
          </div>

          <div className="email-template-page__template-list">
            {filteredTemplates.map(template => (
              <div
                key={template.id}
                className={`email-template-page__template-item ${
                  selectedTemplate?.id === template.id ? 'email-template-page__template-item--active' : ''
                }`}
                onClick={() => handleSelectTemplate(template)}
              >
                <div className="email-template-page__template-header">
                  <div className="email-template-page__template-info">
                    <div className={`email-template-page__template-type email-template-page__template-type--${getTypeColor(template.type)}`}>
                      {getTypeIcon(template.type)}
                    </div>
                    <div>
                      <h3 className="email-template-page__template-name">{template.name}</h3>
                      <p className="email-template-page__template-subject">{template.subject}</p>
                    </div>
                  </div>
                  {template.isDefault && (
                    <span className="email-template-page__default-badge">Default</span>
                  )}
                </div>
                <div className="email-template-page__template-meta">
                  <span className="email-template-page__template-date">
                    Modified {template.lastModified.toLocaleDateString()}
                  </span>
                  <button
                    className="email-template-page__template-delete"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(template.id);
                    }}
                    disabled={template.isDefault}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="email-template-page__main">
          {selectedTemplate || isCreating ? (
            <div className="email-template-page__editor">
              <div className="email-template-page__editor-header">
                <h2 className="email-template-page__editor-title">
                  {isCreating ? 'Create New Template' : selectedTemplate?.name}
                </h2>
                <div className="email-template-page__editor-actions">
                  {!isEditing ? (
                    <>
                      <button
                        className="email-template-page__preview-btn"
                        onClick={handlePreview}
                      >
                        👁️ Preview
                      </button>
                      <button
                        className="email-template-page__edit-btn"
                        onClick={handleEdit}
                      >
                        ✏️ Edit
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="email-template-page__cancel-btn"
                        onClick={handleCancel}
                      >
                        Cancel
                      </button>
                      <button
                        className="email-template-page__save-btn"
                        onClick={handleSave}
                      >
                        💾 Save
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="email-template-page__form">
                <div className="email-template-page__form-row">
                  <div className="email-template-page__form-group">
                    <label className="email-template-page__form-label">Template Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      disabled={!isEditing}
                      className="email-template-page__form-input"
                      placeholder="Enter template name"
                    />
                  </div>
                  <div className="email-template-page__form-group">
                    <label className="email-template-page__form-label">Type</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value as EmailTemplate['type']})}
                      disabled={!isEditing}
                      className="email-template-page__form-select"
                    >
                      <option value="confirmation">Confirmation</option>
                      <option value="reminder">Reminder</option>
                      <option value="cancellation">Cancellation</option>
                      <option value="follow-up">Follow-up</option>
                    </select>
                  </div>
                </div>

                <div className="email-template-page__form-group">
                  <label className="email-template-page__form-label">Subject Line</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    disabled={!isEditing}
                    className="email-template-page__form-input"
                    placeholder="Enter email subject"
                  />
                </div>

                <div className="email-template-page__form-group">
                  <label className="email-template-page__form-label">Email Body</label>
                  <textarea
                    value={formData.body}
                    onChange={(e) => setFormData({...formData, body: e.target.value})}
                    disabled={!isEditing}
                    className="email-template-page__form-textarea"
                    placeholder="Enter email content"
                    rows={15}
                  />
                </div>

                {selectedTemplate && (
                  <div className="email-template-page__variables">
                    <h3 className="email-template-page__variables-title">Available Variables</h3>
                    <div className="email-template-page__variables-list">
                      {selectedTemplate.variables.map(variable => (
                        <span key={variable} className="email-template-page__variable-tag">
                          {`{${variable}}`}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="email-template-page__empty">
              <div className="email-template-page__empty-content">
                <div className="email-template-page__empty-icon">📧</div>
                <h3>Select a Template</h3>
                <p>Choose an email template from the list to view and edit it, or create a new one.</p>
                <button 
                  className="email-template-page__empty-create-btn"
                  onClick={handleCreateNew}
                >
                  Create New Template
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {showPreview && previewData && (
        <div className="email-template-page__preview-modal">
          <div className="email-template-page__preview-content">
            <div className="email-template-page__preview-header">
              <h3>Email Preview</h3>
              <button
                className="email-template-page__preview-close"
                onClick={() => setShowPreview(false)}
              >
                ✕
              </button>
            </div>
            <div className="email-template-page__preview-email">
              <div className="email-template-page__preview-subject">
                <strong>Subject:</strong> {previewData.subject}
              </div>
              <div className="email-template-page__preview-body">
                {previewData.body.split('\n').map((line, index) => (
                  <div key={index}>{line}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmailTemplatePage;
