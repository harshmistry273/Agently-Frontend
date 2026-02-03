import React, { useState, useRef, useCallback } from 'react';

/**
 * Props
 *   onSend   – (text: string) => void   called with trimmed text
 *   disabled – boolean                  true while the agent is typing
 */
export default function InputBar({ onSend, disabled }) {
  const [value, setValue]   = useState('');
  const textareaRef         = useRef(null);

  // auto-resize textarea to fit content (max-height handled in CSS)
  const autoResize = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = el.scrollHeight + 'px';
  }, []);

  const handleChange = (e) => {
    setValue(e.target.value);
    autoResize();
  };

  const handleKeyDown = (e) => {
    // Enter sends; Shift+Enter inserts a newline
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
    // reset height after clearing
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
    textareaRef.current?.focus();
  };

  const canSend = value.trim().length > 0 && !disabled;

  return (
    <div className="input-row">
      <div className="input-wrap">
        <textarea
          ref={textareaRef}
          className="input-textarea"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Type your message…"
          rows={1}
          autoComplete="off"
          spellCheck={false}
        />
        <span className="input-hint">Enter ↵</span>
      </div>

      <button
        className="send-btn"
        onClick={submit}
        disabled={!canSend}
        aria-label="Send message"
      >
        {/* paper-plane icon */}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      </button>
    </div>
  );
}