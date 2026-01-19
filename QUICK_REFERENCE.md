# 🚀 Quick Reference: Firebase + Gemini AI

## Setup (One-Time)

1. **Install dependencies** ✅ (Already done!)
2. **Get Firebase config** → [console.firebase.google.com](https://console.firebase.google.com)
3. **Get Gemini API key** → [makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey)
4. **Update `.env`** with your credentials

## Essential Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run tests
npm test

# Start Firebase emulators (local dev)
firebase emulators:start
```

## Quick Code Snippets

### 🔐 Authentication

```typescript
import { loginWithFirebase } from '@services/firebaseAuthService'

// Login
await loginWithFirebase({ email, password })

// Register
await registerWithFirebase({ email, password, firstName, lastName, phone })

// Logout
await logoutFromFirebase()
```

### 💾 Firestore Database

```typescript
import { getPoliciesFromFirestore, createPolicyInFirestore } from '@services/firestoreService'

// Get user's policies
const policies = await getPoliciesFromFirestore(userId)

// Create policy
await createPolicyInFirestore({ ...policyData })
```

### 🤖 Gemini AI

```typescript
import { useGemini } from '@hooks/useGemini'

const { generate, chat, getRecommendations } = useGemini()

// Generate code
await generate('Create a premium calculator')

// Chat
await chat([{ role: 'user', content: 'What insurance do I need?' }])

// Get recommendations
await getRecommendations({ age: 35, occupation: 'Engineer', ... })
```

## Component Usage

### AI Assistant
```tsx
import AIAssistant from '@components/ai/AIAssistant'

<AIAssistant />
```

### Policy Recommendations
```tsx
import PolicyRecommendations from '@components/ai/PolicyRecommendations'

<PolicyRecommendations />
```

## File Structure

```
src/
├── config/
│   └── firebase.config.ts         # Firebase initialization
├── services/
│   ├── geminiService.ts           # AI features
│   ├── firebaseAuthService.ts     # Authentication
│   └── firestoreService.ts        # Database
├── hooks/
│   ├── useGemini.ts              # AI hook
│   └── useFirebaseAuth.ts        # Auth hook
└── components/
    └── ai/
        ├── AIAssistant.tsx       # Chat component
        └── PolicyRecommendations.tsx
```

## Environment Variables

```env
# Firebase
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
VITE_FIREBASE_MEASUREMENT_ID=...

# Gemini
VITE_GEMINI_API_KEY=...

# Features
VITE_ENABLE_AI_FEATURES=true
VITE_USE_FIREBASE_EMULATOR=false
```

## Common Tasks

### Collect Code from Reference
```typescript
import { generateCode } from '@services/geminiService'

const code = await generateCode(`
  Analyze https://studio--studio-9893300227-892de.us-central1.hosted.app/
  and generate a React component for [feature name]
`)
```

### Add New AI Feature
```typescript
import { useGemini } from '@hooks/useGemini'

const { generate, isLoading } = useGemini()

const result = await generate('Your prompt here')
```

### Query Firestore
```typescript
import { collection, query, where, getDocs } from 'firebase/firestore'
import { db } from '@config/firebase.config'

const q = query(collection(db, 'policies'), where('userId', '==', userId))
const snapshot = await getDocs(q)
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Firebase not initialized | Check `.env` file has all Firebase variables |
| Gemini API error | Verify API key in Google AI Studio |
| Build fails | Run `npm install` and check TypeScript errors |
| Auth not working | Enable Email/Password in Firebase Console |
| No AI response | Check API quota and key validity |

## Resources

- 📖 [FIREBASE_GEMINI_SETUP.md](FIREBASE_GEMINI_SETUP.md) - Complete setup guide
- 🎯 [CODE_COLLECTION_GUIDE.md](CODE_COLLECTION_GUIDE.md) - How to collect code
- ✅ [INTEGRATION_COMPLETE.md](INTEGRATION_COMPLETE.md) - Full integration details
- 📝 [README.md](README.md) - Project overview

## Support Links

- Firebase Console: https://console.firebase.google.com/
- Gemini AI Studio: https://makersuite.google.com/
- Firebase Docs: https://firebase.google.com/docs
- Gemini API Docs: https://ai.google.dev/docs

---

**Status**: ✅ Firebase + Gemini AI fully integrated and ready to use!
