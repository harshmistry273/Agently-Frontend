import React from 'react';

/**
 * Props
 *   message   – error string  (null → banner is hidden)
 *   onDismiss – callback to clear the error
 */
export default function ErrorBanner({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div className="error-banner">
      {/* ⚠ icon */}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8"  x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>

      <span className="error-text">{message}</span>

      {/* manual dismiss × */}
      <button className="error-close" onClick={onDismiss} aria-label="Dismiss error">
        ✕
      </button>
    </div>
  );
}