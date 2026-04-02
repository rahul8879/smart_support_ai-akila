import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import SourceSnippets from './SourceSnippets';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000';

// ── Typing indicator ──────────────────────────────────────────────────────────
const TypingDots = () => (
  <div style={{ display: 'flex', gap: '4px', alignItems: 'center', padding: '2px 0' }}>
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        style={{
          display: 'inline-block',
          width: '7px',
          height: '7px',
          borderRadius: '50%',
          background: 'var(--primary-light)',
          animation: `pulse 1.2s ease ${i * 0.2}s infinite`,
        }}
      />
    ))}
  </div>
);

// ── Single message bubble ─────────────────────────────────────────────────────
const MessageBubble = ({ msg }) => {
  const isUser = msg.role === 'user';

  return (
    <div
      className="fade-in-up"
      style={{
        display: 'flex',
        flexDirection: isUser ? 'row-reverse' : 'row',
        gap: '0.6rem',
        alignItems: 'flex-start',
      }}
    >
      {/* Avatar */}
      <div
        style={{
          width: '32px',
          height: '32px',
          borderRadius: '10px',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.8rem',
          fontWeight: 700,
          background: isUser
            ? 'linear-gradient(135deg, #7C3AED, #5B21B6)'
            : 'rgba(255,255,255,0.06)',
          border: isUser ? 'none' : '1px solid rgba(255,255,255,0.1)',
          boxShadow: isUser ? '0 0 12px rgba(124,58,237,0.3)' : 'none',
          color: isUser ? '#fff' : 'var(--text-muted)',
        }}
      >
        {isUser ? 'U' : '🤖'}
      </div>

      {/* Bubble + sources */}
      <div style={{ maxWidth: '75%', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        <div
          style={{
            padding: '0.75rem 1rem',
            borderRadius: isUser ? '18px 4px 18px 18px' : '4px 18px 18px 18px',
            background: isUser
              ? 'linear-gradient(135deg, #7C3AED, #5B21B6)'
              : '#1F1F3A',
            color: isUser ? '#fff' : 'var(--text)',
            fontSize: '0.875rem',
            lineHeight: 1.65,
            boxShadow: isUser
              ? '0 4px 16px rgba(124,58,237,0.25)'
              : '0 2px 8px rgba(0,0,0,0.3)',
            border: isUser ? 'none' : '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {msg.content === '__typing__' ? <TypingDots /> : msg.content}
        </div>

        {/* Source snippets for bot messages */}
        {!isUser && msg.sources && msg.sources.length > 0 && (
          <SourceSnippets sources={msg.sources} />
        )}
      </div>
    </div>
  );
};

// ── Main Chat Window ──────────────────────────────────────────────────────────
const ChatWindow = ({ docsLoaded }) => {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'bot',
      content: "👋 Hello! I'm SmartSupport AI, powered by RByte.ai. Upload a knowledge base document on the left, then ask me anything about it!",
      sources: [],
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    const question = input.trim();
    if (!question || loading) return;

    setInput('');
    setLoading(true);

    // Add user message
    const userMsg = { id: Date.now(), role: 'user', content: question };
    // Add typing placeholder
    const typingMsg = { id: 'typing', role: 'bot', content: '__typing__', sources: [] };
    setMessages((prev) => [...prev, userMsg, typingMsg]);

    try {
      const { data } = await axios.post(`${API_BASE}/chat`, {
        question,
        chat_history: [],
      });

      setMessages((prev) =>
        prev
          .filter((m) => m.id !== 'typing')
          .concat({
            id: Date.now() + 1,
            role: 'bot',
            content: data.answer,
            sources: data.sources || [],
          })
      );
    } catch (err) {
      const detail = err?.response?.data?.detail || 'Something went wrong. Please try again.';
      setMessages((prev) =>
        prev
          .filter((m) => m.id !== 'typing')
          .concat({
            id: Date.now() + 1,
            role: 'bot',
            content: `⚠️ ${detail}`,
            sources: [],
          })
      );
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div
      className="card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '78vh',
        padding: 0,
        overflow: 'hidden',
      }}
    >
      {/* Chat header bar */}
      <div
        style={{
          padding: '1rem 1.25rem',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          background: 'rgba(255,255,255,0.015)',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            background: docsLoaded ? '#10B981' : '#F59E0B',
            boxShadow: docsLoaded ? '0 0 8px #10B981' : '0 0 8px #F59E0B',
          }}
        />
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)' }}>
          SmartSupport AI
        </span>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
          {docsLoaded ? '— Knowledge base loaded' : '— Awaiting knowledge base'}
        </span>

        {/* Message count badge */}
        {messages.length > 1 && (
          <span
            className="badge badge-purple"
            style={{ marginLeft: 'auto', fontSize: '0.65rem' }}
          >
            {messages.length - 1} msg{messages.length > 2 ? 's' : ''}
          </span>
        )}
      </div>

      {/* Messages area */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        {messages.map((msg) => (
          <MessageBubble key={msg.id} msg={msg} />
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div
        style={{
          padding: '1rem 1.25rem',
          borderTop: '1px solid var(--border-subtle)',
          background: 'rgba(255,255,255,0.015)',
          flexShrink: 0,
        }}
      >
        {!docsLoaded && (
          <div
            style={{
              fontSize: '0.75rem',
              color: '#F59E0B',
              marginBottom: '0.6rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="#F59E0B" strokeWidth="2"/>
              <line x1="12" y1="8" x2="12" y2="12" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round"/>
              <line x1="12" y1="16" x2="12.01" y2="16" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Upload a document first to enable accurate answers
          </div>
        )}

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-end' }}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Ask a question about your documents…"
            rows={1}
            disabled={loading}
            style={{
              flex: 1,
              resize: 'none',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(124, 58, 237, 0.25)',
              borderRadius: '12px',
              padding: '0.75rem 1rem',
              color: 'var(--text)',
              fontSize: '0.875rem',
              fontFamily: 'inherit',
              outline: 'none',
              lineHeight: 1.5,
              transition: 'border-color 0.2s',
              maxHeight: '120px',
              overflowY: 'auto',
            }}
            onFocus={(e) => { e.target.style.borderColor = '#7C3AED'; }}
            onBlur={(e) => { e.target.style.borderColor = 'rgba(124, 58, 237, 0.25)'; }}
            onInput={(e) => {
              e.target.style.height = 'auto';
              e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
            }}
          />

          <button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            className="btn-primary"
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
            title="Send (Enter)"
          >
            {loading ? (
              <div className="spinner" />
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <line x1="22" y1="2" x2="11" y2="13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        </div>

        <p style={{ fontSize: '0.68rem', color: 'var(--text-dim)', marginTop: '0.5rem', textAlign: 'center' }}>
          Press <kbd style={{ background: 'rgba(255,255,255,0.07)', padding: '1px 5px', borderRadius: '4px', fontSize: '0.65rem' }}>Enter</kbd> to send · <kbd style={{ background: 'rgba(255,255,255,0.07)', padding: '1px 5px', borderRadius: '4px', fontSize: '0.65rem' }}>Shift+Enter</kbd> for new line
        </p>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.6; }
        }
      `}</style>
    </div>
  );
};

export default ChatWindow;
