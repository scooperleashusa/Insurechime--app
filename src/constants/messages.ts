export const SUCCESS_MESSAGES = {
  LOGIN: 'Successfully logged in',
  REGISTER: 'Account created successfully',
  LOGOUT: 'Successfully logged out',
  PROFILE_UPDATED: 'Profile updated successfully',
  PASSWORD_CHANGED: 'Password changed successfully',
  POLICY_CREATED: 'Policy created successfully',
  CLAIM_SUBMITTED: 'Claim submitted successfully',
  QUOTE_REQUESTED: 'Quote requested successfully',
  PAYMENT_COMPLETED: 'Payment completed successfully',
  DOCUMENT_UPLOADED: 'Document uploaded successfully',
} as const

export const ERROR_MESSAGES = {
  GENERIC: 'Something went wrong. Please try again.',
  NETWORK: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  SESSION_EXPIRED: 'Your session has expired. Please log in again.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  EMAIL_EXISTS: 'Email already exists.',
  REQUIRED_FIELDS: 'Please fill in all required fields.',
  INVALID_FILE: 'Invalid file type or size.',
  UPLOAD_FAILED: 'File upload failed. Please try again.',
} as const

export const VALIDATION_MESSAGES = {
  EMAIL_REQUIRED: 'Email is required',
  EMAIL_INVALID: 'Please enter a valid email address',
  PASSWORD_REQUIRED: 'Password is required',
  PASSWORD_MIN_LENGTH: 'Password must be at least 8 characters',
  PASSWORD_WEAK: 'Password must contain uppercase, lowercase, and numbers',
  PHONE_INVALID: 'Please enter a valid phone number',
  DATE_INVALID: 'Please enter a valid date',
  AMOUNT_INVALID: 'Please enter a valid amount',
  REQUIRED: 'This field is required',
} as const

export const INFO_MESSAGES = {
  LOADING: 'Loading...',
  NO_DATA: 'No data available',
  NO_POLICIES: 'You don\'t have any policies yet',
  NO_CLAIMS: 'You don\'t have any claims yet',
  NO_QUOTES: 'You don\'t have any quotes yet',
  NO_PAYMENTS: 'No payment history found',
} as const
