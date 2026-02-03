// ── API ──────────────────────────────────────────────
// Base URL is set in .env (VITE_API_URL).
// Full endpoint becomes: {VITE_API_URL}/api/v1/chat-agent
export const API_BASE = import.meta.env.VITE_API_URL || '';
export const CHAT_ENDPOINT = `${API_BASE}/api/v1/chat-agent`;

// ── Welcome-screen quick-prompt chips ─────────────────
export const SUGGESTION_CHIPS = [
  'Who created you?',
  'What can you do?',
  'Tell me a joke',
  'Explain AI in simple terms',
];

// ── Timing (ms) ───────────────────────────────────────
export const ERROR_DISMISS_MS = 5000;   // auto-hide error banner
export const MIN_TYPING_MS   = 600;     // fake minimum typing delay