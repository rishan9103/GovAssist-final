
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getCurrentUser } from '../services/auth'

function Assistant() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! Welcome to GovAssist. What government service can I help you understand today?'
    }
  ])
  const [loading, setLoading] = useState(false)

  const suggestions = [
    {
      icon: '▥',
      title: 'Government Schemes',
      description: 'Explore available schemes and benefits.',
      color: 'blue'
    },
    {
      icon: '▤',
      title: 'Required Documents',
      description: 'Find out which documents you need.',
      color: 'purple'
    },
    {
      icon: '✓',
      title: 'Eligibility Check',
      description: 'Understand eligibility requirements.',
      color: 'green'
    },
    {
      icon: '✎',
      title: 'Application Process',
      description: 'Learn how to apply for services.',
      color: 'orange'
    }
  ]

  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getCurrentUser()
      .then(data => setUser(data))
      .catch(err => setError(err.message));
  }, []);
  
  async function handleSend(e) {
    e.preventDefault()

    if (!input.trim() || loading) return

    const question = input.trim()

    // Display the user's question immediately
    setMessages(prev => [
      ...prev,
      { role: 'user', text: question }
    ])

    setInput('')
    setLoading(true)

    try {
      const response = await fetch('http://127.0.0.1:8000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: question,
          language: 'English'
        })
      })

      if (!response.ok) {
        throw new Error('Backend request failed')
      }

      const data = await response.json()

      // Display the backend response
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: data.answer
        }
      ])

    } catch (error) {
      console.error('Chat API error:', error)

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: 'Unable to connect to GovAssist. Please check whether the backend server is running and try again.'
        }
      ])

    } finally {
      setLoading(false)
    }
  }


  function newConversation() {
    setMessages([
      {
        role: 'assistant',
        text: 'Hello! Welcome to GovAssist. What government service can I help you understand today?'
      }
    ])
    setInput('')
  }

  function selectSuggestion(title) {
    setInput(`Tell me about ${title.toLowerCase()}`)
  }

  return (
    <div className="assistant-page">

      {/* Header */}
      <header className="assistant-header">
        <Link to="/" className="assistant-brand">
          <img src="/images/logo.png" alt="GovAssist" />
          <span>GovAssist</span>
        </Link>

        <div className="header-actions">
          <span className="online-status">
            <span className="status-dot"></span>
            Assistant Online
          </span>

          <span className="header-divider"></span>

          <Link to="/" className="back-home">
            <span className="home-icon"></span>
            Back to Home
          </Link>
        </div>
      </header>

      {/* Main two-column layout */}
      <main className="assistant-layout">

        {/* LEFT COLUMN */}
        <div className="assistant-left">

          {/* Welcome banner */}
          <section className="welcome-banner">
            <div className="welcome-text">
              <span className="welcome-eyebrow">
               YOUR DIGITAL GOVERNMENT GUIDE
              </span>

              {/* User welcome message */}
              {user && (
                <p className="user-welcome">
                  Welcome, {user.full_name}
                </p>
              )}

              {error && (
                <p className="user-error">{error}</p>
              )}

              <h1>
                How can we
                <span>help you today?</span>
              </h1>

              <p>
                Get clear guidance on government schemes,
                eligibility, required documents and application
                procedures. Everything you need, in one place.
              </p>
            </div>

            <div className="building-art" aria-hidden="true">
              <div className="building-flag">⚑</div>
              <div className="building-dome"></div>
              <div className="building-roof"></div>
              <div className="building-body">
                <div></div><div></div><div></div><div></div>
              </div>
              <div className="building-base"></div>
            </div>
          </section>

          {/* Suggested topics */}
          <section className="suggestions-section">
            <div className="suggestions-heading">
              <h2>Explore what you need</h2>
              <p>Choose a topic to get started</p>
            </div>

            <div className="suggestion-grid">
              {suggestions.map(item => (
                <button
                  type="button"
                  className="suggestion-card"
                  key={item.title}
                  onClick={() => selectSuggestion(item.title)}
                >
                  <span className={`suggestion-icon ${item.color}`}>
                    {item.icon}
                  </span>

                  <span className="suggestion-content">
                    <strong>{item.title}</strong>
                    <small>{item.description}</small>
                  </span>

                  <span className="suggestion-arrow">→</span>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: CHAT */}
        <section className="chat-panel">

          <div className="chat-header">
            <div className="chat-title">
              <div className="chat-logo">✦</div>
              <div>
                <h2>GovAssist Assistant</h2>
                <p>Ask anything about government services</p>
              </div>
            </div>

            <select className="language-select" defaultValue="English">
              <option>English</option>
              <option>Malayalam</option>
              <option>Hindi</option>
            </select>
          </div>

          <div className="chat-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div
                className={`message-row ${message.role}`}
                key={index}
              >
                {message.role === 'assistant' && (
                  <div className="message-avatar">✦</div>
                )}

                <div className="message-bubble">
                  {message.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="message-row assistant">
                <div className="message-avatar">✦</div>
                <div className="message-bubble">
                  GovAssist is processing your question...
                </div>
              </div>
            )}
          </div>

          <div className="chat-bottom-area">
            <form className="chat-input-box" onSubmit={handleSend}>
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask about eligibility, documents, or how to apply..."
                rows="1"
                maxLength="2000"
              />

              <button
                type="button"
                className="voice-button"
                aria-label="Voice input"
                title="Voice input"
              >
              <span aria-hidden="true" className="css-icon icon-microphone"></span>
              </button>

              <button
                type="submit"
                className="send-button"
                aria-label="Send question"
                disabled={loading}
              >
                ↑
              </button>
            </form>

            <div className="chat-actions">
              <span className="disclaimer">
                ⓘ &nbsp;GovAssist can make mistakes. Verify important information.
              </span>

              <button
                type="button"
                className="new-chat-button"
                onClick={newConversation}
              >
                ↻ &nbsp;New conversation
              </button>
            </div>
          </div>

        </section>
      </main>

      {/* Footer */}
      <footer className="assistant-footer">
        <img src="/images/logo.png" alt="" />
        <span>© 2026 GovAssist. Smart Government Assistance.</span>
      </footer>

    </div>
  )
}

export default Assistant
