import React from 'react';

/**
 * Animated "..." bubble that appears while the agent is typing.
 * Rendered only when `visible` is true.
 */
export default function TypingIndicator({ visible }) {
  if (!visible) return null;

  return (
    <div className="msg msg--agent">
      <div className="msg-avatar msg-avatar--agent">AI</div>
      <div className="msg-bubble msg-bubble--agent typing-bubble">
        <span className="typing-dot" />
        <span className="typing-dot" style={{ animationDelay: '0.15s' }} />
        <span className="typing-dot" style={{ animationDelay: '0.30s' }} />
      </div>
    </div>
  );
}