# Collecting Code from Firebase Studio Gemini

## Overview
This guide explains how to use Gemini AI to analyze and collect code patterns from the reference website: https://studio--studio-9893300227-892de.us-central1.hosted.app/

## Method 1: Using Gemini AI Service Directly

### Analyze Website Structure
```typescript
import { generateCode } from '@services/geminiService'

const analyzeWebsite = async () => {
  const prompt = `
    Analyze the website at https://studio--studio-9893300227-892de.us-central1.hosted.app/
    
    Please identify:
    1. Overall structure and layout patterns
    2. Component architecture
    3. Styling approach
    4. Navigation patterns
    5. Form implementations
    6. Data visualization methods
    
    Provide insights on how to implement similar patterns in a React + TypeScript application.
  `
  
  const analysis = await generateCode(prompt)
  console.log(analysis)
}
```

### Generate Similar Components
```typescript
import { generateCode } from '@services/geminiService'

const generateSimilarComponent = async () => {
  const prompt = `
    Based on the reference website https://studio--studio-9893300227-892de.us-central1.hosted.app/,
    generate a React TypeScript component for an insurance policy dashboard.
    
    The component should include:
    - Modern card-based layout
    - Policy status indicators
    - Quick action buttons
    - Responsive design
    - TypeScript interfaces
    
    Use the same visual style and patterns as the reference.
  `
  
  const component = await generateCode(prompt)
  return component
}
```

## Method 2: Using the useGemini Hook

### In a React Component
```typescript
import { useState } from 'react'
import { useGemini } from '@hooks/useGemini'
import Button from '@components/common/Button'

const CodeCollector = () => {
  const [collectedCode, setCollectedCode] = useState('')
  const { generate, isLoading } = useGemini()

  const collectCode = async () => {
    const prompt = `
      Analyze https://studio--studio-9893300227-892de.us-central1.hosted.app/
      and generate a TypeScript interface for an insurance policy based on 
      the data structure you observe.
      
      Include all relevant fields like:
      - Policy number
      - Coverage details
      - Premium information
      - Status
      - Dates
    `
    
    const code = await generate(prompt)
    setCollectedCode(code)
  }

  return (
    <div>
      <Button onClick={collectCode} disabled={isLoading}>
        Collect Code from Reference
      </Button>
      {collectedCode && (
        <pre>
          <code>{collectedCode}</code>
        </pre>
      )}
    </div>
  )
}
```

## Method 3: Batch Code Collection

### Collect Multiple Patterns
```typescript
import { generateCode } from '@services/geminiService'

const collectAllPatterns = async () => {
  const patterns = [
    'navigation menu',
    'dashboard cards',
    'form inputs',
    'data tables',
    'modal dialogs',
    'notification system'
  ]

  const results = await Promise.all(
    patterns.map(async pattern => {
      const prompt = `
        From https://studio--studio-9893300227-892de.us-central1.hosted.app/,
        analyze and generate a React TypeScript implementation for: ${pattern}
        
        Include:
        - Component code
        - TypeScript interfaces
        - CSS styling (CSS modules)
        - Props definition
        - Example usage
      `
      
      const code = await generateCode(prompt)
      return { pattern, code }
    })
  )

  return results
}
```

## Method 4: Screenshot Analysis with Gemini Vision

If you have screenshots of the reference website:

```typescript
import { analyzeDocument } from '@services/geminiService'

const analyzeScreenshot = async (screenshotBase64: string) => {
  const prompt = `
    Analyze this screenshot from the insurance website.
    
    Please identify:
    1. UI components and their layout
    2. Color scheme and typography
    3. Interactive elements
    4. Data visualization patterns
    5. Responsive design considerations
    
    Generate React component code that replicates this design.
  `
  
  const analysis = await analyzeDocument(screenshotBase64, prompt)
  return analysis
}
```

## Method 5: Automated Code Collector Component

Complete component for code collection:

```typescript
import { useState } from 'react'
import { useGemini } from '@hooks/useGemini'
import Button from '@components/common/Button'
import Card from '@components/common/Card'

interface CodePattern {
  name: string
  description: string
  code: string
}

const CodeCollectorDashboard = () => {
  const [patterns, setPatterns] = useState<CodePattern[]>([])
  const [selectedPattern, setSelectedPattern] = useState('')
  const { generate, isLoading } = useGemini()

  const patternTypes = [
    { name: 'Header Navigation', desc: 'Main navigation bar with logo and menu' },
    { name: 'Dashboard Cards', desc: 'Stats and quick info cards' },
    { name: 'Policy List', desc: 'Table/list view of policies' },
    { name: 'Form Layout', desc: 'Form components and validation' },
    { name: 'Modal System', desc: 'Popup modals and dialogs' },
    { name: 'Chart Components', desc: 'Data visualization charts' },
  ]

  const collectPattern = async (patternName: string, description: string) => {
    const prompt = `
      Reference: https://studio--studio-9893300227-892de.us-central1.hosted.app/
      
      Generate a complete React + TypeScript implementation for: ${patternName}
      Description: ${description}
      
      Requirements:
      1. Fully typed TypeScript component
      2. CSS module styling
      3. Props interface
      4. State management (if needed)
      5. Responsive design
      6. Accessibility features
      7. Example usage
      
      Match the visual style and UX patterns from the reference website.
      Provide production-ready code.
    `
    
    const code = await generate(prompt)
    
    const newPattern: CodePattern = {
      name: patternName,
      description,
      code
    }
    
    setPatterns(prev => [...prev, newPattern])
  }

  const collectAllPatterns = async () => {
    for (const pattern of patternTypes) {
      await collectPattern(pattern.name, pattern.desc)
    }
  }

  return (
    <div className="code-collector">
      <Card>
        <h2>Code Pattern Collector</h2>
        <p>Collect code patterns from the reference website using Gemini AI</p>

        <div className="pattern-grid">
          {patternTypes.map(pattern => (
            <Button
              key={pattern.name}
              onClick={() => collectPattern(pattern.name, pattern.desc)}
              disabled={isLoading}
              variant="secondary"
            >
              Collect: {pattern.name}
            </Button>
          ))}
        </div>

        <Button
          onClick={collectAllPatterns}
          disabled={isLoading}
          fullWidth
        >
          {isLoading ? 'Collecting...' : 'Collect All Patterns'}
        </Button>

        <div className="collected-patterns">
          <h3>Collected Patterns ({patterns.length})</h3>
          {patterns.map((pattern, index) => (
            <Card key={index}>
              <h4>{pattern.name}</h4>
              <p>{pattern.description}</p>
              <pre>
                <code>{pattern.code}</code>
              </pre>
              <Button onClick={() => navigator.clipboard.writeText(pattern.code)}>
                Copy Code
              </Button>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default CodeCollectorDashboard
```

## Method 6: API-based Collection

Automate code collection via API calls:

```typescript
import { generateCode } from '@services/geminiService'

interface CollectionRequest {
  componentType: string
  features: string[]
  styling: 'css' | 'styled-components' | 'tailwind'
  stateManagement: 'useState' | 'redux' | 'none'
}

const collectCodeWithConfig = async (config: CollectionRequest) => {
  const prompt = `
    Reference website: https://studio--studio-9893300227-892de.us-central1.hosted.app/
    
    Generate a ${config.componentType} component with:
    - Features: ${config.features.join(', ')}
    - Styling: ${config.styling}
    - State: ${config.stateManagement}
    
    Match the design patterns from the reference.
    Provide complete, production-ready code.
  `
  
  return await generateCode(prompt)
}

// Usage
const dashboardCode = await collectCodeWithConfig({
  componentType: 'Dashboard',
  features: ['stats cards', 'recent activity', 'quick actions'],
  styling: 'css',
  stateManagement: 'redux'
})
```

## Method 7: Interactive Chat-based Collection

Use the AI assistant to iteratively collect code:

```typescript
import { chatWithAI } from '@services/geminiService'

const interactiveCodeCollection = async () => {
  const messages = [
    {
      role: 'user',
      content: 'I need to build components similar to https://studio--studio-9893300227-892de.us-central1.hosted.app/. What should we start with?'
    }
  ]
  
  let response = await chatWithAI(messages)
  console.log('AI:', response)
  
  // Continue the conversation
  messages.push(
    { role: 'assistant', content: response },
    { role: 'user', content: 'Generate the header navigation component first.' }
  )
  
  response = await chatWithAI(messages)
  console.log('Generated Code:', response)
  
  return response
}
```

## Best Practices

### 1. Specific Prompts
```typescript
// ❌ Bad
const code = await generate('Make something like the website')

// ✅ Good
const code = await generate(`
  From https://studio--studio-9893300227-892de.us-central1.hosted.app/,
  replicate the dashboard stats card component.
  
  Requirements:
  - TypeScript
  - CSS modules
  - Props: title, value, trend, icon
  - Responsive: mobile-first
  - Accessibility: ARIA labels
`)
```

### 2. Iterative Refinement
```typescript
const refineComponent = async (initialCode: string, feedback: string) => {
  const prompt = `
    Here's the component I generated:
    ${initialCode}
    
    Please improve it based on this feedback:
    ${feedback}
    
    Reference style: https://studio--studio-9893300227-892de.us-central1.hosted.app/
  `
  
  return await generateCode(prompt)
}
```

### 3. Save Collected Code
```typescript
import { storage } from '@utils/storage'

const saveCollectedCode = (pattern: string, code: string) => {
  const collected = storage.get('collectedCode') || {}
  collected[pattern] = {
    code,
    timestamp: new Date().toISOString(),
    source: 'https://studio--studio-9893300227-892de.us-central1.hosted.app/'
  }
  storage.set('collectedCode', collected)
}
```

## Example: Complete Workflow

```typescript
import { useState, useEffect } from 'react'
import { useGemini } from '@hooks/useGemini'
import { storage } from '@utils/storage'

const CompleteCodeCollector = () => {
  const [collectedCode, setCollectedCode] = useState<Record<string, any>>({})
  const { generate, isLoading } = useGemini()

  useEffect(() => {
    // Load previously collected code
    const saved = storage.get('collectedCode')
    if (saved) setCollectedCode(saved)
  }, [])

  const collectComponent = async (componentName: string) => {
    const prompt = `
      Reference: https://studio--studio-9893300227-892de.us-central1.hosted.app/
      
      Generate a ${componentName} component that matches the reference design.
      
      Include:
      1. Complete TypeScript component
      2. CSS modules styling
      3. Type definitions
      4. Example usage
      5. Unit tests skeleton
      
      Make it production-ready and maintainable.
    `
    
    const code = await generate(prompt)
    
    const newCollected = {
      ...collectedCode,
      [componentName]: {
        code,
        timestamp: new Date().toISOString(),
        source: 'reference-website'
      }
    }
    
    setCollectedCode(newCollected)
    storage.set('collectedCode', newCollected)
    
    return code
  }

  const exportAllCode = () => {
    const blob = new Blob([JSON.stringify(collectedCode, null, 2)], {
      type: 'application/json'
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'collected-code.json'
    a.click()
  }

  return (
    <div>
      <h1>Code Collector from Reference Website</h1>
      <button onClick={() => collectComponent('Header')}>
        Collect Header
      </button>
      <button onClick={() => collectComponent('Dashboard')}>
        Collect Dashboard
      </button>
      <button onClick={exportAllCode}>
        Export All Code
      </button>
      
      {isLoading && <p>Collecting code...</p>}
      
      <div>
        <h2>Collected Components: {Object.keys(collectedCode).length}</h2>
        {Object.entries(collectedCode).map(([name, data]: [string, any]) => (
          <details key={name}>
            <summary>{name} - {new Date(data.timestamp).toLocaleString()}</summary>
            <pre>{data.code}</pre>
          </details>
        ))}
      </div>
    </div>
  )
}

export default CompleteCodeCollector
```

## Important Notes

1. **API Quotas**: Gemini API has rate limits. Implement throttling for batch operations.
2. **Code Review**: Always review generated code before using in production.
3. **Testing**: Test collected code thoroughly in your environment.
4. **Attribution**: Keep track of what was generated from the reference.
5. **Customization**: Adapt collected code to match your exact requirements.

## Next Steps

1. Set up your Gemini API key in `.env`
2. Choose a collection method from above
3. Start collecting code patterns
4. Review and integrate collected code
5. Test thoroughly
6. Customize as needed

Happy code collecting! 🎉
