import { useState, useCallback, useRef } from 'react';
import { sendMessage } from '../services/api';
import { formatTime, uid }  from '../utils/formatTime';
import { ERROR_DISMISS_MS, MIN_TYPING_MS } from '../constants';

// ── message shape ──────────────────────────────────────
// { id, role: 'user'|'agent', text, time }

export default function useChat() {
  const [messages, setMessages]   = useState([]);
  const [loading,  setLoading]    = useState(false);   // typing indicator
  const [error,    setError]      = useState(null);    // error banner text | null
  const dismissTimer              = useRef(null);

  // ── helpers ──────────────────────────────────────────
  const pushMsg = useCallback((role, text) => {
    setMessages((prev) => [
      ...prev,
      { id: uid(role), role, text, time: formatTime() },
    ]);
  }, []);

  const showError = useCallback((msg) => {
    setError(msg);
    // auto-dismiss
    if (dismissTimer.current) clearTimeout(dismissTimer.current);
    dismissTimer.current = setTimeout(() => setError(null), ERROR_DISMISS_MS);
  }, []);

  // ── main action ──────────────────────────────────────
  const send = useCallback(async (text) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    // 1. optimistic user bubble
    pushMsg('user', trimmed);

    // 2. show typing dots
    setLoading(true);

    try {
      // enforce a minimum perceived "thinking" delay so the UI doesn't
      // flash the typing indicator for < 600 ms on fast responses
      const [agentText] = await Promise.all([
        sendMessage(trimmed),
        new Promise((r) => setTimeout(r, MIN_TYPING_MS)),
      ]);

      pushMsg('agent', agentText);
    } catch (err) {
      console.error('[useChat]', err);
      showError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }, [loading, pushMsg, showError]);

  // ── clear error manually ─────────────────────────────
  const dismissError = useCallback(() => {
    if (dismissTimer.current) clearTimeout(dismissTimer.current);
    setError(null);
  }, []);

  return { messages, loading, error, send, dismissError };
}