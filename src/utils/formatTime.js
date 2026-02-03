/**
 * Returns current time as "HH:MM" (12-hr with am/pm).
 * Used as the timestamp label under each message bubble.
 */
export function formatTime(date = new Date()) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/**
 * Tiny unique-id generator.  Good enough for message keys;
 * swap with crypto.randomUUID() if you need true UUIDs.
 */
let _id = 0;
export function uid(prefix = 'msg') {
  return `${prefix}_${++_id}_${Date.now()}`;
}