# Firebase & Gemini AI Integration Guide

## Overview
This application is now integrated with Firebase for backend services and Google's Gemini AI for intelligent features.

## Firebase Setup

### 1. Create a Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: "insurechime" (or your preferred name)
4. Enable Google Analytics (optional)
5. Wait for project creation

### 2. Enable Firebase Services

#### Authentication
1. In Firebase Console, go to **Authentication** → **Sign-in method**
2. Enable **Email/Password** provider
3. (Optional) Enable other providers like Google, Facebook, etc.

#### Firestore Database
1. Go to **Firestore Database**
2. Click **Create database**
3. Choose **Start in production mode** (or test mode for development)
4. Select your database location

#### Storage
1. Go to **Storage**
2. Click **Get started**
3. Accept security rules
4. Your storage bucket is ready

### 3. Get Firebase Configuration
1. Go to **Project Settings** (gear icon) → **General**
2. Scroll to **Your apps** section
3. Click **Web app** icon (</>) to add web app
4. Register app with nickname "insurechime-web"
5. Copy the Firebase configuration object

### 4. Configure Environment Variables
Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Update the `.env` file with your Firebase credentials:

```env
VITE_FIREBASE_API_KEY=your_actual_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

## Gemini AI Setup

### 1. Get Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click **Get API key**
4. Create a new API key or use existing one
5. Copy the API key

### 2. Configure Gemini API Key
Add to your `.env` file:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

## Firebase Emulator Setup (Development)

For local development, you can use Firebase emulators:

### 1. Install Firebase CLI
```bash
npm install -g firebase-tools
```

### 2. Login to Firebase
```bash
firebase login
```

### 3. Initialize Firebase Emulators
```bash
firebase init emulators
```

Select:
- Authentication Emulator (port 9099)
- Firestore Emulator (port 8080)
- Storage Emulator (port 9199)

### 4. Start Emulators
```bash
firebase emulators:start
```

### 5. Configure App to Use Emulators
Update `.env`:
```env
VITE_USE_FIREBASE_EMULATOR=true
```

## Usage Examples

### Firebase Authentication

```typescript
import { loginWithFirebase, registerWithFirebase } from '@services/firebaseAuthService'

// Login
const result = await loginWithFirebase({
  email: 'user@example.com',
  password: 'password123'
})

// Register
const result = await registerWithFirebase({
  email: 'user@example.com',
  password: 'password123',
  firstName: 'John',
  lastName: 'Doe',
  phone: '1234567890'
})
```

### Firestore Database

```typescript
import { getPoliciesFromFirestore, createPolicyInFirestore } from '@services/firestoreService'

// Get user policies
const policies = await getPoliciesFromFirestore(userId)

// Create new policy
const newPolicy = await createPolicyInFirestore({
  userId: 'user123',
  policyNumber: 'POL-001',
  type: 'auto',
  status: 'active',
  // ... other fields
})
```

### Gemini AI

```typescript
import { useGemini } from '@hooks/useGemini'

function MyComponent() {
  const { generate, getRecommendations, isLoading } = useGemini()

  const handleGenerate = async () => {
    const code = await generate('Create a premium calculator function')
    console.log(code)
  }

  const handleRecommendations = async () => {
    const recommendations = await getRecommendations({
      age: 35,
      occupation: 'Engineer',
      familyStatus: 'Married with 2 kids',
      budget: '$500/month'
    })
    console.log(recommendations)
  }

  return (
    <div>
      <button onClick={handleGenerate} disabled={isLoading}>
        Generate Code
      </button>
      <button onClick={handleRecommendations} disabled={isLoading}>
        Get Recommendations
      </button>
    </div>
  )
}
```

## Features Enabled

### Firebase Features
- ✅ **Email/Password Authentication**
- ✅ **User Profile Management**
- ✅ **Firestore Database** for policies, claims, quotes
- ✅ **Cloud Storage** for document uploads
- ✅ **Real-time Updates** (Firestore listeners)
- ✅ **Security Rules** for data protection

### Gemini AI Features
- ✅ **Code Generation** - Generate insurance calculation functions
- ✅ **Policy Recommendations** - AI-powered policy suggestions
- ✅ **Document Analysis** - Analyze insurance documents with Gemini Vision
- ✅ **Claim Requirements** - Analyze claims and suggest required documents
- ✅ **AI Chat Assistant** - Interactive insurance assistant
- ✅ **Premium Calculators** - Auto-generate calculation logic

## Security Best Practices

1. **Never commit `.env` file** - It contains sensitive API keys
2. **Use Firebase Security Rules** - Restrict database access
3. **Enable App Check** - Protect against unauthorized API usage
4. **Rotate API Keys** regularly
5. **Use HTTPS only** in production
6. **Implement rate limiting** for AI requests
7. **Validate all user inputs** before Firestore writes

## Firestore Security Rules Example

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Policies
    match /policies/{policyId} {
      allow read: if request.auth != null && 
        resource.data.userId == request.auth.uid;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
  }
}
```

## Troubleshooting

### Firebase Connection Issues
- Verify API keys in `.env`
- Check Firebase project is enabled
- Ensure billing is enabled (for production)
- Check browser console for CORS errors

### Gemini AI Errors
- Verify API key is valid
- Check quota limits in Google AI Studio
- Ensure prompt is not too long (max 30k tokens)
- Review API usage and billing

### Build Errors
- Clear node_modules: `rm -rf node_modules package-lock.json && npm install`
- Check TypeScript errors: `npm run build`
- Verify all imports use path aliases correctly

## Next Steps

1. **Configure Firebase Security Rules** in Firebase Console
2. **Enable Firebase Hosting** for deployment
3. **Set up Firebase Functions** for backend logic
4. **Implement rate limiting** for Gemini API
5. **Add error tracking** (e.g., Sentry)
6. **Configure CI/CD** pipeline
7. **Set up monitoring** and analytics

## Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Gemini API Documentation](https://ai.google.dev/docs)
- [Firebase Emulator Suite](https://firebase.google.com/docs/emulator-suite)
- [Google AI Studio](https://makersuite.google.com/)

## Support

For issues or questions:
- Firebase: [Firebase Support](https://firebase.google.com/support)
- Gemini AI: [Google AI Developer Forum](https://developers.google.com/community)
