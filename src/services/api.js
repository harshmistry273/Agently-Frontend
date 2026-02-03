import { CHAT_ENDPOINT } from '../constants';

/**
 * POST a user message to the FastAPI chat-agent.
 *
 * @param {string} userMessage   – the text the user typed
 * @returns {Promise<string>}    – the agent's reply text
 * @throws  {Error}              – on network or non-OK response
 *
 * Response shape expected from the backend:
 *   { data: "...", message: "...", error: null, status: true }
 */
export async function sendMessage(userMessage) {
  const response = await fetch(CHAT_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ user_message: userMessage }),
  });

  // ── 1. read raw text first so an empty body never crashes us ──
  const raw = await response.text();

  // ── 2. if the body is empty, bail out with a clear message ──
  if (!raw || raw.trim() === '') {
    throw new Error(
      `Empty response from server (HTTP ${response.status}). ` +
      'Check that your FastAPI route returns a JSONResponse and that the exception handler is in place.'
    );
  }

  // ── 3. try to parse; if it's not valid JSON surface that too ──
  let json;
  try {
    json = JSON.parse(raw);
  } catch {
    throw new Error(
      `Server returned non-JSON (HTTP ${response.status}): ${raw.slice(0, 120)}`
    );
  }

  // ── 4. check for backend-level error flags ──
  if (!response.ok || json.status === false) {
    throw new Error(json.error || json.message || `Request failed (${response.status})`);
  }

  return json.data; // the agent's reply string
}