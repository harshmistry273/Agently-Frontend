import React, { useEffect, useRef } from 'react';
import useChat            from '../hooks/useChat';
import MessageBubble      from './MessageBubble';
import TypingIndicator    from './TypingIndicator';
import ErrorBanner        from './ErrorBanner';
import InputBar           from './InputBar';
import { SUGGESTION_CHIPS } from '../constants';

export default function ChatWindow() {
  const { messages, loading, error, send, dismissError } = useChat();
  const bottomRef = useRef(null);   // scroll anchor

  // ── auto-scroll to latest message ──────────────────
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // ── chip click → pre-fill & send immediately ───────
  const handleChip = (text) => send(text);

  // ── welcome screen (shown only when 0 messages) ───
  const Welcome = (
    <div className="welcome">
      <div className="welcome-icon">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none"
          stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
      </div>
      <h2>Hello, how can I help?</h2>
      <p>Send a message and your agent will respond in real time.</p>
      <div className="welcome-chips">
        {SUGGESTION_CHIPS.map((chip) => (
          <button key={chip} className="chip" onClick={() => handleChip(chip)}>
            {chip}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="layout">
      {/* ── Header ── */}
      <header className="header">
        <div className="header-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
        </div>
        <div className="header-text">
          <div className="header-title">Chat Agent</div>
          <div className="header-sub">POST /api/v1/chat-agent</div>
        </div>
        <div className="status-badge">
          <span className="status-dot" />
          <span>online</span>
        </div>
      </header>

      {/* ── Message list ── */}
      <div className="messages">
        {messages.length === 0 && Welcome}

        {messages.map((msg) => (
          <MessageBubble key={msg.id} role={msg.role} text={msg.text} time={msg.time} />
        ))}

        <TypingIndicator visible={loading} />

        {/* invisible anchor for auto-scroll */}
        <div ref={bottomRef} />
      </div>

      {/* ── Error banner ── */}
      <ErrorBanner message={error} onDismiss={dismissError} />

      {/* ── Input ── */}
      <InputBar onSend={send} disabled={loading} />
    </div>
  );
}