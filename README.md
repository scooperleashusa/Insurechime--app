# InsureChime - AI-Powered Insurance Management Platform

A modern, comprehensive insurance web application built with React, TypeScript, Redux Toolkit, Firebase, and Google's Gemini AI.

## 🌟 Features

### Core Features
- 🔐 **Authentication**: Secure Firebase authentication with email/password
- 📋 **Policy Management**: View and manage insurance policies with Firestore
- 📝 **Claims Processing**: File and track insurance claims
- 💰 **Quote Requests**: Get and compare insurance quotes
- 💳 **Payment Processing**: Manage payments and payment methods
- 👤 **Profile Management**: Update user information and preferences
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices

### 🤖 AI-Powered Features (NEW!)
- 💬 **AI Chat Assistant**: Interactive insurance assistant powered by Gemini AI
- 🎯 **Smart Policy Recommendations**: Personalized policy suggestions based on user profile
- 📄 **Document Analysis**: AI-powered document extraction using Gemini Vision
- 🔍 **Claim Requirements Analysis**: Intelligent claim document suggestions
- 💻 **Code Generation**: Auto-generate insurance calculators and functions
- 🌐 **Reference Code Collection**: Collect and adapt code from reference websites

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 + TypeScript
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **Build Tool**: Vite
- **Styling**: CSS Modules
- **HTTP Client**: Axios

### Backend & AI
- **Backend**: Firebase (Authentication, Firestore, Storage)
- **AI**: Google Gemini AI (Pro & Pro Vision)
- **Database**: Cloud Firestore
- **Storage**: Firebase Cloud Storage

### Testing
- **Unit Tests**: Vitest
- **E2E Tests**: Playwright

## Project Structure

```
InsureChime--app/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── common/         # Common components (Button, Input, Card, etc.)
│   │   ├── auth/           # Authentication components
│   │   ├── dashboard/      # Dashboard-specific components
│   │   ├── policies/       # Policy-related components
│   │   ├── claims/         # Claims-related components
│   │   ├── quotes/         # Quote-related components
│   │   ├── payments/       # Payment-related components
│   │   ├── profile/        # Profile-related components
│   │   └── ai/             # 🆕 AI-powered components
│   ├── pages/              # Page components
│   ├── services/           # API services
│   │   ├── geminiService.ts      # 🆕 Gemini AI service
│   │   ├── firebaseAuthService.ts # 🆕 Firebase auth
│   │   └── firestoreService.ts   # 🆕 Firestore database
│   ├── store/              # Redux store
│   ├── hooks/              # Custom React hooks
│   │   ├── useGemini.ts         # 🆕 Gemini AI hook
│   │   └── useFirebaseAuth.ts   # 🆕 Firebase auth hook
│   ├── utils/              # Utility functions
│   ├── types/              # TypeScript type definitions
│   ├── constants/          # Application constants
│   ├── config/             # Configuration files
│   │   └── firebase.config.ts    # 🆕 Firebase configuration
│   ├── styles/             # Global styles
│   ├── assets/             # Static assets
│   ├── App.tsx             # Main App component
│   ├── main.tsx            # Application entry point
│   └── vite-env.d.ts       # Vite type definitions
├── public/                 # Public assets
├── tests/                  # Test files
├── docs/                   # Documentation
├── FIREBASE_GEMINI_SETUP.md    # 🆕 Setup guide
├── CODE_COLLECTION_GUIDE.md    # 🆕 Code collection guide
├── INTEGRATION_COMPLETE.md     # 🆕 Integration details
├── QUICK_REFERENCE.md          # 🆕 Quick reference
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## ⚠️ Deployment Policy

**Vercel integration is NOT permitted for this project.** This application must not be deployed to Vercel. The project is configured to use alternative deployment platforms only.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Git
- Firebase account ([console.firebase.google.com](https://console.firebase.google.com))
- Google Cloud account with Gemini API access ([makersuite.google.com](https://makersuite.google.com))

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/scooperleashusa/Insurechime--app.git
   cd Insurechime--app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```

4. **Configure Firebase & Gemini AI** (Important!)
   
   Update the `.env` file with your credentials:
   ```env
   # Firebase Configuration
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
   VITE_FIREBASE_APP_ID=1:123456789:web:abc123
   
   # Gemini AI Configuration
   VITE_GEMINI_API_KEY=your_gemini_api_key
   
   # Feature Flags
   VITE_ENABLE_AI_FEATURES=true
   ```
   
   📖 See [FIREBASE_GEMINI_SETUP.md](FIREBASE_GEMINI_SETUP.md) for detailed setup instructions

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Open your browser and visit: `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run unit tests
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Contact

- **Email**: support@insurechime.com
- **Phone**: 1-800-INSURE-ME
- **Website**: https://insurechime.com