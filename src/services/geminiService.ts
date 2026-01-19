import { GoogleGenerativeAI } from '@google/generative-ai'

// Initialize Gemini AI
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || ''

if (!API_KEY && import.meta.env.PROD) {
  console.warn('⚠️ Gemini API key not found. AI features will be disabled.')
}

const genAI = new GoogleGenerativeAI(API_KEY)

// Available models
export const GEMINI_MODELS = {
  PRO: 'gemini-pro',
  PRO_VISION: 'gemini-pro-vision',
} as const

/**
 * Generate code using Gemini AI
 */
export const generateCode = async (prompt: string, model: string = GEMINI_MODELS.PRO) => {
  try {
    const geminiModel = genAI.getGenerativeModel({ model })
    const result = await geminiModel.generateContent(prompt)
    const response = await result.response
    return response.text()
  } catch (error: any) {
    console.error('Gemini AI Error:', error)
    throw new Error(`Failed to generate code: ${error.message}`)
  }
}

/**
 * Analyze insurance documents using Gemini Vision
 */
export const analyzeDocument = async (imageData: string, prompt: string) => {
  try {
    const model = genAI.getGenerativeModel({ model: GEMINI_MODELS.PRO_VISION })
    
    const imageParts = [
      {
        inlineData: {
          data: imageData,
          mimeType: 'image/jpeg',
        },
      },
    ]

    const result = await model.generateContent([prompt, ...imageParts])
    const response = await result.response
    return response.text()
  } catch (error: any) {
    console.error('Gemini Vision Error:', error)
    throw new Error(`Failed to analyze document: ${error.message}`)
  }
}

/**
 * Generate insurance policy recommendations
 */
export const generatePolicyRecommendations = async (userProfile: any) => {
  const prompt = `
    Based on the following user profile, generate personalized insurance policy recommendations:
    
    User Profile:
    - Age: ${userProfile.age}
    - Occupation: ${userProfile.occupation}
    - Family Status: ${userProfile.familyStatus}
    - Current Policies: ${userProfile.currentPolicies?.join(', ') || 'None'}
    - Budget: ${userProfile.budget}
    
    Please provide:
    1. Recommended insurance types
    2. Coverage amounts
    3. Estimated premiums
    4. Why these policies are suitable
    
    Format the response as JSON.
  `

  return generateCode(prompt)
}

/**
 * Analyze claim description and suggest required documents
 */
export const analyzeClaimRequirements = async (claimDescription: string, claimType: string) => {
  const prompt = `
    Analyze this insurance claim and suggest required documents:
    
    Claim Type: ${claimType}
    Description: ${claimDescription}
    
    Please provide:
    1. List of required documents
    2. Information needed for processing
    3. Estimated processing time
    4. Any red flags or concerns
    
    Format the response as JSON.
  `

  return generateCode(prompt)
}

/**
 * Chat with Gemini AI assistant
 */
export const chatWithAI = async (messages: Array<{ role: string; content: string }>) => {
  try {
    const model = genAI.getGenerativeModel({ model: GEMINI_MODELS.PRO })
    
    // Convert messages to Gemini format
    const chat = model.startChat({
      history: messages.slice(0, -1).map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      })),
    })

    const lastMessage = messages[messages.length - 1]
    const result = await chat.sendMessage(lastMessage.content)
    const response = await result.response
    
    return response.text()
  } catch (error: any) {
    console.error('Gemini Chat Error:', error)
    throw new Error(`Chat failed: ${error.message}`)
  }
}

/**
 * Generate code snippets for insurance calculations
 */
export const generateInsuranceCalculator = async (calculationType: string, requirements: string) => {
  const prompt = `
    Generate a TypeScript function for the following insurance calculation:
    
    Type: ${calculationType}
    Requirements: ${requirements}
    
    The function should:
    1. Be fully typed with TypeScript
    2. Include input validation
    3. Handle edge cases
    4. Include JSDoc comments
    5. Return detailed calculation breakdown
    
    Provide only the code, no explanations.
  `

  return generateCode(prompt)
}

export default genAI
