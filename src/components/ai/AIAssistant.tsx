import { useState } from 'react'
import { useGemini } from '@hooks/useGemini'
import Button from '@components/common/Button'
import Card from '@components/common/Card'
import Loader from '@components/common/Loader'
import './AIAssistant.css'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const AIAssistant = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m your AI insurance assistant. How can I help you today?',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const { chat, isLoading, error } = useGemini()

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')

    try {
      const chatHistory = [...messages, userMessage].map(msg => ({
        role: msg.role,
        content: msg.content,
      }))

      const response = await chat(chatHistory)

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (err) {
      console.error('Chat error:', err)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="ai-assistant">
      <Card>
        <div className="ai-assistant__header">
          <h2>AI Insurance Assistant</h2>
          <span className="ai-assistant__badge">Powered by Gemini</span>
        </div>

        <div className="ai-assistant__messages">
          {messages.map(message => (
            <div
              key={message.id}
              className={`ai-assistant__message ai-assistant__message--${message.role}`}
            >
              <div className="ai-assistant__message-header">
                <span className="ai-assistant__message-role">
                  {message.role === 'user' ? 'You' : 'AI Assistant'}
                </span>
                <span className="ai-assistant__message-time">
                  {message.timestamp.toLocaleTimeString()}
                </span>
              </div>
              <div className="ai-assistant__message-content">{message.content}</div>
            </div>
          ))}

          {isLoading && (
            <div className="ai-assistant__message ai-assistant__message--assistant">
              <Loader size="small" />
              <span>Thinking...</span>
            </div>
          )}
        </div>

        {error && <div className="ai-assistant__error">{error}</div>}

        <div className="ai-assistant__input">
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything about insurance..."
            disabled={isLoading}
            rows={3}
          />
          <Button onClick={handleSend} disabled={isLoading || !input.trim()}>
            Send
          </Button>
        </div>

        <div className="ai-assistant__suggestions">
          <p>Try asking:</p>
          <button onClick={() => setInput('What types of insurance do you offer?')}>
            What types of insurance do you offer?
          </button>
          <button onClick={() => setInput('How do I file a claim?')}>
            How do I file a claim?
          </button>
          <button onClick={() => setInput('What factors affect my premium?')}>
            What factors affect my premium?
          </button>
        </div>
      </Card>
    </div>
  )
}

export default AIAssistant
