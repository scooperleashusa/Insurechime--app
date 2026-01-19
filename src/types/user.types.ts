export interface UserProfile {
  id: string
  email: string
  firstName: string
  lastName: string
  phone: string
  dateOfBirth: string
  address: UserAddress
  avatar?: string
  preferences: UserPreferences
  createdAt: string
  updatedAt: string
}

export interface UserAddress {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface UserPreferences {
  emailNotifications: boolean
  smsNotifications: boolean
  newsletter: boolean
  language: string
  theme: 'light' | 'dark' | 'auto'
}

export interface UserState {
  profile: UserProfile | null
  isLoading: boolean
  error: string | null
}
