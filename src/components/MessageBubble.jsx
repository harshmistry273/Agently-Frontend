import React from 'react';

/**
 * Props
 *   role  – 'user' | 'agent'
 *   text  – message body
 *   time  – formatted time string (e.g. "02:14 PM")
 */
export default function MessageBubble({ role, text, time }) {
  const isUser = role === 'user';

  return (
    <div className={`msg ${isUser ? 'msg--user' : 'msg--agent'}`}>
      {/* avatar */}
      <div className={`msg-avatar ${isUser ? 'msg-avatar--user' : 'msg-avatar--agent'}`}>
        {isUser ? 'You' : 'AI'}
      </div>

      {/* bubble + timestamp */}
      <div className="msg-content">
        <div className={`msg-bubble ${isUser ? 'msg-bubble--user' : 'msg-bubble--agent'}`}>
          {text}
        </div>
        <div className={`msg-time ${isUser ? 'msg-time--user' : ''}`}>
          {time}
        </div>
      </div>
    </div>
  );
}