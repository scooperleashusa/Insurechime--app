import { useState } from 'react'
import {
  generateCode,
  analyzeDocument,
  generatePolicyRecommendations,
  analyzeClaimRequirements,
  chatWithAI,
  generateInsuranceCalculator,
} from '@services/geminiService'

export const useGemini = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const generate = async (prompt: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await generateCode(prompt)
      return result
    } catch (err: any) {
      setError(err.message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const analyze = async (imageData: string, prompt: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await analyzeDocument(imageData, prompt)
      return result
    } catch (err: any) {
      setError(err.message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const getRecommendations = async (userProfile: any) => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await generatePolicyRecommendations(userProfile)
      return result
    } catch (err: any) {
      setError(err.message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const analyzeClaimNeeds = async (claimDescription: string, claimType: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await analyzeClaimRequirements(claimDescription, claimType)
      return result
    } catch (err: any) {
      setError(err.message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const chat = async (messages: Array<{ role: string; content: string }>) => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await chatWithAI(messages)
      return result
    } catch (err: any) {
      setError(err.message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const generateCalculator = async (calculationType: string, requirements: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await generateInsuranceCalculator(calculationType, requirements)
      return result
    } catch (err: any) {
      setError(err.message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  return {
    generate,
    analyze,
    getRecommendations,
    analyzeClaimNeeds,
    chat,
    generateCalculator,
    isLoading,
    error,
  }
}
