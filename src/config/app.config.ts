export const APP_CONFIG = {
  NAME: 'InsureChime',
  VERSION: '1.0.0',
  DESCRIPTION: 'Comprehensive Insurance Management Platform',
  CONTACT_EMAIL: 'support@insurechime.com',
  CONTACT_PHONE: '1-800-INSURE-ME',
  
  // Feature flags
  FEATURES: {
    MULTI_POLICY: true,
    CLAIMS_TRACKING: true,
    QUOTE_COMPARISON: true,
    ONLINE_PAYMENTS: true,
    DOCUMENT_UPLOAD: true,
    CHAT_SUPPORT: true,
  },
  
  // Pagination
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
  
  // File uploads
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_FILE_TYPES: ['pdf', 'jpg', 'jpeg', 'png', 'doc', 'docx'],
  
  // Session
  SESSION_TIMEOUT: 30 * 60 * 1000, // 30 minutes
} as const
