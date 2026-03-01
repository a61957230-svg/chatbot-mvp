'use client';

import { useChat } from '@ai-sdk/react';
import ReactMarkdown from 'react-markdown';

export default function Home() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/chat',
    maxSteps: 1,
  });

  return (
    <div className="chat-container">
      <header className="header">
        <h1>🤖 AI Chatbot</h1>
        <span className={`status ${!isLoading ? 'connected' : ''}`}>
          {isLoading ? '● Thinking...' : '● Ready'}
        </span>
      </header>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="empty-state">
            <p>Start a conversation!</p>
            <p style={{ fontSize: '0.875rem' }}>
              Powered by Vercel AI SDK
            </p>
          </div>
        ) : (
          messages.map((m, i) => (
            <div key={i} className={`message ${m.role === 'user' ? 'user' : 'bot'}`}>
              {m.role === 'bot' ? <ReactMarkdown>{m.content}</ReactMarkdown> : m.content}
            </div>
          ))
        )}

        <div ref={(el) => {
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }} />
      </div>

      <form className="input-container" onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={handleInputChange}
          placeholder="Type your message..."
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading || !input?.trim()}>
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </form>
    </div>
  );
}
